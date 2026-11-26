// =============================================================================
// Construye las <section data-scene> a partir del manifiesto (scenes-data.js).
// Así 80+ escenas no se escriben a mano en index.html y el orden vive en un solo lugar.
//
// Dos tipos de escena:
//   · HTML: si existe una plantilla para su slug (src/js/templates/), se maqueta
//     con texto real, imágenes en su lugar y animaciones propias.
//   · Imagen: si no, se usa el frame exportado de Figma (o un marcador si falta).
// =============================================================================
import { CHAPTERS, INDEX_HOTSPOTS } from './scenes-data.js';
import { TEMPLATES } from './templates/index.js';

// Vite resuelve en el build todas las imágenes de escena que existan.
const IMAGES = import.meta.glob('../assets/images/scenes/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

const FRAME = { width: 1400, height: 790 };

/** Mismo algoritmo que scripts/optimize-images.mjs → slugify. */
export const slugify = (name) =>
  name
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const imageFor = (slug) => ({
  large: IMAGES[`../assets/images/scenes/${slug}.webp`],
  small: IMAGES[`../assets/images/scenes/${slug}-1400.webp`],
});

const el = (tag, attrs = {}, children = []) => {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === undefined || value === false) continue;
    if (key === 'text') node.textContent = value;
    else node.setAttribute(key, value === true ? '' : value);
  }
  node.append(...children);
  return node;
};

/**
 * Lista plana de escenas con su capítulo. Es la "ruta" que usa la navegación.
 * @returns {{ chapter: import('./scenes-data.js').Chapter, scene: import('./scenes-data.js').Scene, slug: string }[]}
 */
export function flatScenes() {
  return CHAPTERS.flatMap((chapter) =>
    chapter.scenes.map((scene) => ({ chapter, scene, slug: scene.file ?? slugify(scene.frame) })),
  );
}

/** Escena maquetada en HTML a partir de su plantilla. */
function htmlScene(template, ctx) {
  const wrapper = document.createElement('div');
  // Las plantillas son código propio del proyecto (no contenido externo).
  wrapper.innerHTML = template(ctx);
  return [...wrapper.childNodes];
}

/** Escena de imagen: el frame exportado de Figma o un marcador. */
function imageScene({ chapter, scene, slug }, i, ctx) {
  const { large, small } = imageFor(slug);
  const isFirstScene = i === 0;

  // Título accesible: un solo <h1> en la primera escena, <h2> en el resto.
  const heading = el(isFirstScene ? 'h1' : 'h2', {
    class: 'sr-only',
    text: isFirstScene ? 'Alejandra Martínez · Portafolio 2026' : scene.title,
  });

  const media =
    large || small
      ? el('img', {
          class: 'frame__img',
          src: small ?? large,
          srcset: small && large ? `${small} 1400w, ${large} 2800w` : undefined,
          sizes: `min(100vw, calc(100dvh * ${FRAME.width} / ${FRAME.height}))`,
          width: FRAME.width,
          height: FRAME.height,
          alt: scene.alt ?? scene.title,
          loading: i < 2 ? 'eager' : 'lazy',
          decoding: 'async',
          fetchpriority: i === 0 ? 'high' : undefined,
        })
      : el('div', { class: 'frame__placeholder', role: 'img', 'aria-label': scene.alt ?? scene.title }, [
          el('span', { class: 'frame__placeholder-name', text: scene.frame }),
          el('span', { class: 'frame__placeholder-file', text: `design-exports/${scene.frame}.png  ·  Figma ${scene.node}` }),
        ]);

  const frame = el('div', { class: 'frame', 'data-anim': 'frame' }, [media]);

  // Índice en imagen (solo si no hay plantilla HTML): zonas clicables encima de cada capítulo.
  if (slug === 'indice') {
    const nav = el('nav', { class: 'frame__hotspots', 'aria-label': 'Capítulos' });
    const ol = el('ol');
    for (const spot of INDEX_HOTSPOTS) {
      const target = CHAPTERS.find((c) => c.number === spot.chapter);
      const index = ctx.gotoChapter(spot.chapter);
      if (index === undefined) continue;
      ol.append(
        el('li', {}, [
          el('button', {
            type: 'button',
            class: 'hotspot',
            'data-goto': String(index),
            style: `--x:${spot.x}%;--y:${spot.y}%;--w:${spot.w}%;--h:${spot.h}%`,
            text: `Capítulo ${spot.chapter}: ${target.title}`,
          }),
        ]),
      );
    }
    nav.append(ol);
    frame.append(nav);
  }

  return [heading, frame];
}

/**
 * Pinta todas las escenas dentro de `root`.
 * @param {HTMLElement} root
 * @returns {ReturnType<typeof flatScenes>}
 */
export function renderScenes(root) {
  const list = flatScenes();
  const firstOfChapter = new Map(); // número de capítulo → índice de su primera escena
  list.forEach(({ chapter }, i) => {
    if (chapter.number && !firstOfChapter.has(chapter.number)) firstOfChapter.set(chapter.number, i);
  });
  const ctx = { gotoChapter: (n) => firstOfChapter.get(n) };

  const sections = list.map((item, i) => {
    const { chapter, scene, slug } = item;
    const template = TEMPLATES[slug];

    return el(
      'section',
      {
        class: `scene scene--${chapter.kind} ${template ? `scene--html scene--${slug}` : ''}`.trim(),
        'data-scene': true,
        'data-chapter': chapter.id,
        'data-title': scene.title,
        'data-slug': slug,
      },
      template ? htmlScene(template, ctx) : imageScene(item, i, ctx),
    );
  });

  root.replaceChildren(...sections);
  return list;
}
