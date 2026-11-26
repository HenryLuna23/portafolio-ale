// =============================================================================
// CIERRE — Figma sección «FINAL» (505:1323): CIERRE 1 (505:1324) y CIERRE 2 (505:1398).
// Posiciones y textos de docs/figma-estructura.xml; colores, tamaños y estilo del
// botón comprobados sobre una captura 1:1 de la sección (MCP get_screenshot, 24/11/2026).
//
// Animaciones (el cierre no sale en el video del prototipo):
//   · Entre escenas: fundido cruzado (Dissolve de Figma, ~300 ms), como los capítulos 2–9.
//   · Cierre 1: las tres STAR BOTTLE flotan suavemente, desfasadas, con el mismo vaivén
//     de las botellas de «Inicio» del capítulo 1 (subir ~9 px y mecerse ±3°, 3–4 s).
//   · Cierre 2: quieto. «Volver al inicio» lleva al índice.
// Estilos en scenes/_cierre.scss.
// =============================================================================
import { pos, deco, lamina } from './helpers.js';
import { CHAPTERS } from '../scenes-data.js';

import estrella1 from '../../assets/images/capitulo-final/star-bottle.webp';
import estrella2 from '../../assets/images/capitulo-final/star-bottle-1.webp';
import estrella3 from '../../assets/images/capitulo-final/star-bottle-2.webp';
import fondoMarco from '../../assets/images/capitulo-final/image-69.webp';
import letteringPortafolio from '../../assets/images/capitulo-final/image-70.webp';

/**
 * Posición del índice en la ruta de escenas (lo que espera `data-goto`).
 * Se cuenta en el manifiesto igual que render-scenes.js → flatScenes(). Si no se
 * encuentra, el índice va justo antes de la primera escena del capítulo 1.
 */
function indiceIndex(gotoChapter) {
  let i = 0;
  for (const chapter of CHAPTERS) {
    for (const scene of chapter.scenes) {
      if (scene.frame === 'INDICE') return i;
      i += 1;
    }
  }
  const first = gotoChapter?.(1);
  return first === undefined ? undefined : first - 1;
}

// --- CIERRE 1 (Figma 505:1324) --------------------------------------------------
function cierre1() {
  // Tres STAR BOTTLE de 219 px en y 285 (x 274, 590, 906); cada una flota con su ritmo.
  const estrellas = lamina(
    { x: 274, y: 285, w: 851, h: 219, anim: 'fade', cls: 'cierre-estrellas' },
    (p) => `
      ${p({ x: 274, y: 285, w: 219, src: estrella1, cls: 'cierre-flota', style: '--fd:3.6s;--fdl:-0.4s' })}
      ${p({ x: 590, y: 285, w: 219, src: estrella2, cls: 'cierre-flota', style: '--fd:4.1s;--fdl:-1.7s' })}
      ${p({ x: 906, y: 285, w: 219, src: estrella3, cls: 'cierre-flota', style: '--fd:3.8s;--fdl:-2.9s' })}`,
  );

  return `
    <div class="art" aria-hidden="true"></div>

    <div class="frame frame--html">
      <h2 class="fx cierre-centro" style="${pos(446, 167, 507)}" data-anim>
        <span class="cierre-nota block">No son solo proyectos...</span>
        <span class="tx-h2 block">Son ideas y lecciones</span>
      </h2>
      ${estrellas}
      <p class="fx cierre-centro" style="${pos(385, 571, 630)}" data-anim>
        <span class="tx-h2 block">Que llenan tu cielo, de estrellas</span>
        <span class="cierre-nota cierre-nota--italica block">(Aprendizajes)</span>
      </p>
    </div>`;
}

// --- CIERRE 2 (Figma 505:1398) --------------------------------------------------
function cierre2({ gotoChapter } = {}) {
  const indice = indiceIndex(gotoChapter);

  return `
    <div class="art" aria-hidden="true">
      <!-- «image 69» mide 1474 × 864 en (-37, -37); el export ya viene recortado al frame (1400 × 790). -->
      ${deco({ x: 0, y: 0, w: 1400, src: fondoMarco, cls: 'cierre-marco only-frame', anim: 'fade' })}
    </div>

    <div class="frame frame--html">
      <!-- La frase se lee de corrido: «Y colorín colorado, al final de este portafolio has llegado». -->
      <h2 class="fx cierre-frase" style="${pos(0, 0, 1400, 790)}" data-anim>
        <span class="fx tx-h2 tx-cream cierre-frase__a" style="${pos(200, 268, 656)}">Y colorín colorado, al final de este</span>
        <img class="fx cierre-lettering" style="${pos(217, 290, 966, 210)}" src="${letteringPortafolio}"
             alt="portafolio" width="966" height="210" decoding="async" />
        <span class="fx tx-h2 tx-cream cierre-frase__b" style="${pos(941, 513, 243)}">has llegado</span>
      </h2>

      <div class="fx cierre-contacto" style="${pos(127, 618, 468, 109)}" data-anim>
        <p class="tx-h2 tx-cream cierre-contacto__titulo">Escribamos<br />tu historia</p>
        <span class="cierre-contacto__linea" aria-hidden="true"></span>
        <address class="tx-body cierre-contacto__datos">
          Alejandra Martínez<br />
          <a href="tel:61797182">6179 7182</a><br />
          <a href="mailto:alemar0605@gmail.com">alemar0605@gmail.com</a>
        </address>
      </div>

      <button type="button" class="fx cierre-volver" style="${pos(1119, 85, 184, 39)}" data-anim="fade"
              data-goto="${indice ?? ''}" ${indice === undefined ? 'disabled' : ''}>Volver al inicio</button>
    </div>`;
}

/** slug de la escena (sale del nombre del frame) → plantilla. */
export const CIERRE = {
  'cierre-1': cierre1,
  'cierre-2': cierre2,
};
