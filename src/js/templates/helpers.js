// =============================================================================
// Ayudas para escribir escenas en HTML con las medidas del Figma.
//
// Todas las coordenadas son píxeles del frame de Figma (1400 × 790).
// El CSS (components/_html-frame.scss) las convierte:
//   · Pantalla ancha ("modo frame"): posición absoluta en % del frame, igual que en Figma.
//   · Móvil / vertical ("modo flujo"): el texto se apila y se puede desplazar.
// =============================================================================

/**
 * Estilo de posición en px del Figma.
 * @param {number} x @param {number} y @param {number} [w] @param {number} [h]
 */
export const pos = (x, y, w, h) =>
  [`--x:${x}`, `--y:${y}`, w != null && `--w:${w}`, h != null && `--h:${h}`, w && h && `--r:${w}/${h}`]
    .filter(Boolean)
    .join(';');

/**
 * Marcador para una imagen que todavía no está en el proyecto.
 * Guarda la proporción exacta del Figma y dice qué archivo va ahí.
 * @param {{ x:number, y:number, w:number, h:number, name:string, node:string, file:string, anim?:string, cls?:string }} o
 */
export const placeholder = ({ x, y, w, h, name, node, file, anim = 'up', cls = '' }) => `
  <figure class="fx ph ${cls}" style="${pos(x, y, w, h)}" ${anim === 'none' ? '' : `data-anim="${anim}"`} role="img"
          aria-label="Imagen pendiente: ${name}">
    <span class="ph__name">${name}</span>
    <span class="ph__file">${file} · ${w}×${h} · Figma ${node}</span>
  </figure>`;

/**
 * Fotografía o captura de contenido posicionada con las medidas del Figma.
 * @param {{ x:number, y:number, w:number, h:number, src:string, alt:string, anim?:string, cls?:string }} o
 */
export const photo = ({ x, y, w, h, src, alt, anim = 'up', cls = '' }) => `
  <img class="fx fx-photo ${cls}" style="${pos(x, y, w, h)}" ${anim === 'none' ? '' : `data-anim="${anim}"`}
       src="${src}" alt="${alt}" width="${w}" height="${h}" loading="lazy" decoding="async" />`;

/**
 * Imagen decorativa posicionada en la capa de arte (detrás del texto).
 * El envoltorio anima la entrada/salida; la imagen, el movimiento continuo.
 */
export const deco = ({ x, y, w, src, cls = '', anim = 'sink', inner = '', style = '' }) => `
  <div class="deco ${cls}" style="${pos(x, y, w)};${style}" data-anim="${anim}">
    ${inner || `<img src="${src}" alt="" width="${Math.round(w)}" decoding="async" />`}
  </div>`;

/**
 * Una capa de mar (instancia del componente OLEAJE de Figma). Igual que en el
 * prototipo, cambia de forma entre sus 3 variantes con un fundido corto.
 * No lleva data-anim de escena para que el oleaje sea continuo y su bucle no se
 * bloquee con la propiedad transition/transform de entrada.
 * @param {'back'|'front'} kind  trasera o delantera
 * @param {string[]} srcs        las 3 formas, en el orden en que se muestran
 * @param {number} y             altura en el frame (px del Figma)
 */
const ola = (kind, srcs, y) => `
  <div class="deco wave wave--${kind} wave--swap" style="${pos(0, y, 1400)}">
    ${srcs.map((src, i) => `<img class="wave__v wave__v--${i + 1}" src="${src}" alt="" width="1400" height="205" decoding="async" />`).join('')}
  </div>`;

/**
 * Mar de «Inicio» del capítulo 1: las 3 variantes reales de OLEAJE (1413 × 257)
 * se van reemplazando con un fundido (la siguiente aparece encima de la actual).
 * @param {'back'|'front'} kind  detrás o delante de las botellas
 * @param {string[]} srcs        las 3 imágenes, en el orden en que aparecen
 * @param {number} y             altura en el frame (px del Figma)
 */
export const fadeWave = (kind, srcs, y, cls = '') => `
  <div class="deco wave-fade wave-fade--${kind} ${cls}" style="${pos(0, y, 1413)}">
    ${srcs.map((src, i) => `<img class="wave__v wave-fade__v wave-fade__v--${i + 1}" src="${src}" alt="" width="1413" height="257" decoding="async" />`).join('')}
  </div>`;

/** Ola TRASERA: va detrás de barcos y botellas. */
export const backWave = (srcs, y = 637) => ola('back', srcs, y);

/** Ola DELANTERA: tapa la parte de abajo de lo que flota. */
export const frontWave = (srcs, y = 738) => ola('front', srcs, y);

/** Las dos olas juntas (escenas sin nada flotando entre ellas). */
export const waves = ({ back, front, backY = 637, frontY = 738 }) => `
  ${backWave(back, backY)}
  ${frontWave(front, frontY)}`;

/**
 * Arena (Figma «image 56»): la duna con textura de los capítulos 2 y 3.
 * Se estira a la caja dada (x, y, w, h en px del Figma); por defecto, la del Figma.
 */
export const arena = (src, { x = 0, y = 254, w = 1400, h = 536, cls = '' } = {}) => `
  <div class="deco arena ${cls}" style="${pos(x, y, w, h)}">
    <img src="${src}" alt="" width="${w}" height="${h}" decoding="async" />
  </div>`;

/**
 * Sombra elíptica sobre la arena (las elipses con degradado radial del Figma).
 * Si va unida a algo que salta o flota, comparte --jd (duración) y --jl (desfase).
 */
export const sombra = ({ x, y, w, h, cls = '', style = '' }) => `
  <div class="deco sombra ${cls}" style="${pos(x, y, w, h)};${style}"></div>`;

/**
 * Lámina: un grupo de piezas que en pantallas anchas va en su sitio del Figma y en
 * móvil se escala entero (mantiene la composición). Las piezas usan las medidas
 * del Figma; se convierten a % de la lámina.
 * @param {{ x:number, y:number, w:number, h:number, anim?:string, cls?:string, label?:string }} box
 * @param {(piece: (o: { x:number, y:number, w:number, src:string, cls?:string, style?:string }) => string) => string} fill
 */
export const lamina = ({ x, y, w, h, anim = 'zoom', cls = '', label = '' }, fill) => {
  const piece = ({ x: px, y: py, w: pw, src, cls: pc = '', style = '' }) => `
    <span class="lamina__piece ${pc}" style="left:${((px - x) / w) * 100}%;top:${((py - y) / h) * 100}%;width:${(pw / w) * 100}%;${style}">
      <img src="${src}" alt="" decoding="async" />
    </span>`;
  return `
  <figure class="fx lamina ${cls}" style="${pos(x, y, w, h)}" data-anim="${anim}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>
    ${fill(piece)}
  </figure>`;
};

/** Breadcrumb del capítulo (arriba a la derecha). */
export const breadcrumb = (text) => `
  <p class="fx breadcrumb-fx tx-eyebrow" style="${pos(861, 50, 501)}" data-anim="fade">${text}</p>`;
