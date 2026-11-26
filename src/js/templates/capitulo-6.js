// =============================================================================
// CAPÍTULO 6 — ITD Bootcamp: Identidad de marca y estrategia (Holyoke Nutrition)
// Figma: sección «PROYECTO 6» (docs/figma-estructura.xml). Posiciones y textos
// copiados de cada frame; tamaños y alineaciones comprobados sobre el video del
// prototipo (2:40 → 3:06; 1 px del video recortado = 1 px del frame).
//
// Animaciones (video del prototipo):
//   · Entre escenas: fundido cruzado (Dissolve de Figma, ~300 ms), sin desplazamientos
//     ni escalas. También Resultado → primer patrón (2:49.36 → 2:49.66).
//   · Mar: las dos capas de OLEAJE cambian de forma en el ciclo de 1.2 s (todas las escenas).
//   · Entregables (patrones de fruta): cada patrón es una ESCENA distinta y está quieto.
//     En el video la persona navega a mano: frutas mezcladas (22) → vasos (23) →
//     arándanos (24) y luego alterna arándanos ↔ fresas (25, «Resultados más») con
//     ← / → cada vez más rápido (la URL del prototipo cambia node-id 309-183 ↔ 309-191).
//     No hay bucle automático: el cambio es el fundido normal entre escenas.
// Estilos en scenes/_capitulo-6.scss (lo común en _arena.scss y _html-frame.scss).
// =============================================================================
import { pos, photo, deco, fadeWave, breadcrumb } from './helpers.js';

import numero6 from '../../assets/images/capitulo-6/6.webp';
import refLocal from '../../assets/images/capitulo-6/ref.webp'; // REF: image 23 + pie (se recorta el pie)
import esencia from '../../assets/images/capitulo-6/2-9.webp';
import powerOfLittle from '../../assets/images/capitulo-6/7-1.webp';
import purpose from '../../assets/images/capitulo-6/8-1.webp';
import coreIdea from '../../assets/images/capitulo-6/core-idea-1.webp';
import iconografia from '../../assets/images/capitulo-6/21-1.webp';
import pilares from '../../assets/images/capitulo-6/28-1.webp';
import wrapUp from '../../assets/images/capitulo-6/31-1.webp';
import qrBrandbook from '../../assets/images/capitulo-6/holyokenutritionbrandbook-1.webp';
import patronMezcla from '../../assets/images/capitulo-6/22-1.webp';
import patronVasos from '../../assets/images/capitulo-6/23-1.webp';
import patronArandanos from '../../assets/images/capitulo-6/24-1.webp';
import patronFresas from '../../assets/images/capitulo-6/25-1.webp';
// Mar: las mismas 3 variantes de OLEAJE del capítulo 1.
import oleaje1 from '../../assets/images/capitulo-1/oleaje-1.webp';
import oleaje2 from '../../assets/images/capitulo-1/oleaje-2.webp';
import oleaje3 from '../../assets/images/capitulo-1/oleaje-3.webp';

const MIGA = '6. ITD Bootcamp: Identidad de marca y estrategia';

/** Mar del Figma (instancias OLEAJE en y 637 y 738). */
const mar = () => `
  ${fadeWave('back', [oleaje1, oleaje3, oleaje2], 637)}
  ${fadeWave('front', [oleaje3, oleaje2, oleaje1], 738)}`;

/** Paso numerado («01 · Título · texto»). */
const paso = ({ x, y, n, titulo, cuerpo }) => `
  <article class="fx paso c6-paso" style="${pos(x, y, 354)}" data-anim>
    <p class="tx-num" aria-hidden="true">${n}</p>
    <h3 class="tx-h3"><span class="sr-only">${n}. </span>${titulo}</h3>
    ${cuerpo}
  </article>`;

// --- INICIO - PROYECTO 6 (Figma 252:190) --------------------------------------
function inicio() {
  // Frame 1 (462, 432): cuatro columnas separadas por filetes de 1 px (x 211, 425, 650).
  const persona = (w, lineas) => `<p class="c6-team__p" style="--cw:${w}">${lineas.join('<br />')}</p>`;
  const filete = '<span class="c6-team__divider" aria-hidden="true"></span>';

  return `
    <div class="art" aria-hidden="true">
      <!-- «6» (Ragick 560 px): imagen exportada; el glifo cae en x 127–444, y 140–539 como en el video. -->
      <div class="deco inicio-num-img" style="${pos(125.5, 140, 369)}" data-anim="fade">
        <img src="${numero6}" alt="" width="369" height="400" />
      </div>
      ${mar()}
    </div>

    <div class="frame frame--html">
      <p class="only-flow tx-eyebrow" data-anim="fade">Capítulo 6</p>
      <p class="fx tx-body" style="${pos(462, 108, 343)}" data-anim>
        <strong>Cliente: Holyoke Nutrition</strong><br />Holyoke, Massachusetts, Estados Unidos, 2026
      </p>
      <h2 class="fx" style="${pos(462, 186, 795)}" data-anim>
        <span class="tx-display block">ITD Bootcamp</span>
        <span class="tx-h2 block c6-inicio-sub">Identidad de marca y estrategia</span>
      </h2>
      <p class="fx tx-body font-bold" style="${pos(462, 404, 249)}" data-anim>Proyecto Grupal:</p>
      <div class="fx tx-body c6-team" style="${pos(462, 432, 865)}" data-anim>
        ${persona(201, ['Alejandra Martínez', 'Escuela Mónica Herrera', '<a href="mailto:alemar0605@gmail.com">alemar0605@gmail.com</a>'])}
        ${filete}
        ${persona(193, ['Ángel Mahcuca', 'Escuela Mónica Herrera', 'El Salvador'])}
        ${filete}
        ${persona(204, ['Helen Almaret', 'Escuela Mónica Herrera', 'El Salvador'])}
        ${filete}
        ${persona(204, ['Cristina Peralta', 'Escuela Mónica Herrera', 'El Salvador'])}
      </div>
    </div>`;
}

// --- TEXTO - PROYECTO 6 (Figma 252:114) ---------------------------------------
function texto() {
  return `
    <div class="art" aria-hidden="true">${mar()}</div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">ITD Bootcamp: contexto, reto y metodología</h2>

      <article class="fx block-text" style="${pos(138, 133, 454)}" data-anim>
        <h3 class="tx-h2 block-text__title">Contexto</h3>
        <p class="tx-body tx-justify">
          En una semana de bootcamp investigamos Holyoke Nutrition, un club de nutrición en Holyoke, Massachusetts, y
          construimos su estrategia de marca: de un problema de afluencia a una idea central, “el poder de lo pequeño”,
          plasmada en un brandbook.
        </p>
      </article>

      <article class="fx block-text" style="${pos(138, 346, 458)}" data-anim>
        <h3 class="tx-h2 block-text__title">El reto</h3>
        <p class="tx-body tx-justify">
          A pesar de promociones y activaciones, el local recibía algunos días solo 3 o 4 personas, muy por debajo de lo
          que su dueña esperaba. El desafío era encontrar por qué no lograba atraer ni retener clientes de forma constante.
        </p>
      </article>

      <article class="fx block-text" style="${pos(140, 543, 456)}" data-anim>
        <h3 class="tx-h2 block-text__title">Metodología</h3>
        <p class="tx-body tx-justify">
          Design Thinking en siete días: investigación del contexto de Holyoke, entrevista a la fundadora, observación de
          la operación, análisis FODA y perfiles de usuario, para pasar al branding, la comunicación y el posicionamiento.
        </p>
      </article>
    </div>`;
}

// --- PROCESO TÉCNICO - PROYECTO 6 (Figma 252:167) -----------------------------
function procesoTecnico() {
  return `
    <div class="art" aria-hidden="true">${mar()}</div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="fx tx-h2 c6-centro" style="${pos(418, 234, 565)}" data-anim>Proceso de diseño</h2>

      ${paso({
        x: 119,
        y: 362,
        n: '01',
        titulo: 'Investigar',
        cuerpo: `<p class="tx-body">Estudiamos el contexto de Holyoke, entrevistamos a la fundadora y observamos cómo opera el local.</p>`,
      })}
      ${paso({
        x: 523,
        y: 362,
        n: '02',
        titulo: 'Encontrar el problema',
        cuerpo: `<p class="tx-body">El FODA apuntó a tres frentes: presencia digital, alianzas locales y fidelización. La clave estaba en dejar de vender solo un producto y contar una historia.</p>`,
      })}
      ${paso({
        x: 927,
        y: 362,
        n: '03',
        titulo: 'Proponer',
        cuerpo: `
          <div class="tx-body">
            <p class="tx-justify">Definimos la marca y la llevamos a un brandbook en tres etapas:</p>
            <ul class="c6-etapas">
              <li>Propuesta de marca</li>
              <li>Identidad visual</li>
              <li>Marketing digital</li>
            </ul>
          </div>`,
      })}
    </div>`;
}

// --- PROCESO - PROYECTO 6 (Figma 252:132) -------------------------------------
function proceso() {
  return `
    <div class="art" aria-hidden="true">${mar()}</div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}

      <section class="fx c6-ucd" style="${pos(89, 96, 565)}" data-anim>
        <h2 class="tx-h2">Design Thinking</h2>
        <ol class="ucd-fx c6-ucd__circulos" aria-label="Etapas de Design Thinking">
          <li>Empatizar</li>
          <li>Definir</li>
          <li>Idear</li>
          <li>Prototipar</li>
          <li>Validar</li>
        </ol>
        <h3 class="tx-h3 c6-ucd__sub">¿Qué encontramos?</h3>
        <ul class="tx-body tx-justify c6-hallazgos">
          <li><strong>La fachada no dice qué se vende:</strong> algunas personas entraban pensando que era una clínica de nutrición o solo venta de polvos.</li>
          <li>Los clientes lo ven como un snack, no como un compromiso con su salud; casi nadie hacía el test que da pie a un plan recurrente.</li>
          <li>Además del producto y la marca que lo respalda, <strong>no había una propuesta de valor propia</strong>, y no se guardaban contactos para fidelizar.</li>
          <li>Su batido más completo es también el más caro (hasta $13), en una comunidad sensible al precio.</li>
          <li><strong>El activo sin contar:</strong> la historia de Jazmín, que cambió sus hábitos, bajó de peso y ganó confianza.</li>
        </ul>
      </section>

      <!-- REF (861, 200): foto 434 × 357 y pie centrado 10 px debajo (x −4, 442 de ancho). -->
      <figure class="fx caption-fig c6-ref" style="${pos(857, 200, 442)}" data-anim>
        <img src="${refLocal}" width="434" height="357" loading="lazy" decoding="async"
             alt="Pizarra del menú dentro de Holyoke Nutrition: tés y batidos como Bahama Breeze, Blue Lagoon y Georgia Peach, con precios y pasos para armar el pedido." />
        <figcaption class="tx-body">Vista dentro del local Holyoke Nutrition - Visita de campo</figcaption>
      </figure>
    </div>`;
}

// --- RESULTADOS - PROYECTO 6 (Figma 252:151) ----------------------------------
function resultados() {
  // Coordenadas del Figma; dentro de la galería se restan (81, 297).
  const lam = (x, y, w, src, alt, cls = '') =>
    photo({ x: x - 81, y: y - 297, w, h: 167, src, alt, anim: 'none', cls: `c6-lamina ${cls}` });

  return `
    <div class="art" aria-hidden="true">${mar()}</div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <article class="fx block-text" style="${pos(81, 127, 1239)}" data-anim>
        <h2 class="tx-h2 block-text__title c6-centro">Resultado:</h2>
        <p class="tx-body tx-justify">
          Entregamos a Holyoke Nutrition un brandbook que define quién es la marca, cómo se ve y cómo habla. Su idea
          central es “el poder de lo pequeño”: las pequeñas decisiones saludables que, día a día, cambian una historia.
          Su tagline: Real energy. Real people. Real change.
        </p>
      </article>

      <figure class="fx c6-galeria" style="${pos(81, 297, 1243, 375)}" data-anim>
        ${lam(81, 297, 297, esencia, 'Portada del brandbook: «The essence in Holyoke Nutrition», con un vaso y frutas lilas.')}
        ${lam(396, 297, 297, powerOfLittle, 'Concepto de marca «The power of little» sobre fondo rojo.')}
        ${lam(712, 297, 296, purpose, 'Propósito de marca: mostrar que las historias reales y las pequeñas decisiones saludables lo cambian todo («Everything»).')}
        ${lam(1027, 297, 297, coreIdea, 'Core idea: Holyoke Nutrition es donde la energía real vuelve a empezar, un batido a la vez.')}
        ${lam(81, 505, 297, iconografia, 'Iconografía de la marca: vasos, arándano, fresa y banana, individuales y en variaciones.')}
        ${lam(396, 505, 297, pilares, 'Pilares de contenido para redes: energía y regreso, gente real, energía diaria y comunidad.')}
        ${lam(713, 505, 296, wrapUp, 'Cierre del brandbook: «To wrap up».')}
        ${photo({ x: 1092 - 81, y: 505 - 297, w: 167, h: 167, src: qrBrandbook, anim: 'none', cls: 'c6-lamina c6-qr', alt: 'Código QR para abrir el brandbook de Holyoke Nutrition.' })}
      </figure>
    </div>`;
}

// --- ENTREGABLES: patrones de fruta a pantalla completa -----------------------
/**
 * Patrón del brandbook (rounded-rectangle «22 1», «23 1»…). En pantallas anchas va en su
 * caja del Figma (tapa el mar salvo unos px de borde); en móvil cubre toda la escena.
 */
const patron = ({ x, y, w, h, src, titulo, alt }) => () => `
  <div class="c6-fondo only-flow" style="background-image:url('${src}')" aria-hidden="true"></div>
  <div class="art only-frame" aria-hidden="true">
    ${mar()}
    <div class="deco c6-patron" style="${pos(x, y, w, h)}" data-anim="fade">
      <img src="${src}" alt="" width="${w}" height="${h}" decoding="async" />
    </div>
  </div>

  <div class="frame frame--html">
    ${breadcrumb(MIGA)}
    <h2 class="sr-only">${titulo}</h2>
    <p class="sr-only">${alt}</p>
  </div>`;

const entregable1 = patron({
  x: 0, y: 4, w: 1396, h: 785, src: patronMezcla,
  titulo: 'ITD Bootcamp: patrón de marca con frutas mezcladas',
  alt: 'Patrón de Holyoke Nutrition con vasos turquesa, fresas, bananas y arándanos sobre fondo blanco.',
});
const entregable2 = patron({
  x: 0, y: -6, w: 1400, h: 788, src: patronVasos,
  titulo: 'ITD Bootcamp: patrón de vasos',
  alt: 'Patrón de Holyoke Nutrition con vasos turquesa en diagonal sobre fondo blanco.',
});
const entregable3 = patron({
  x: 0, y: 0, w: 1400, h: 788, src: patronArandanos,
  titulo: 'ITD Bootcamp: patrón de arándanos',
  alt: 'Patrón de Holyoke Nutrition con arándanos azules de hojas verdes sobre fondo blanco.',
});
const resultadosMas = patron({
  x: 0, y: 2, w: 1400, h: 788, src: patronFresas,
  titulo: 'ITD Bootcamp: patrón de fresas',
  alt: 'Patrón de Holyoke Nutrition con fresas rojas en rosetones sobre fondo blanco.',
});

/** slug de la escena (sale del nombre del frame) → plantilla. */
export const CAPITULO_6 = {
  'inicio-proyecto-6': inicio,
  'texto-proyecto-6': texto,
  'proceso-tecnico-proyecto-6': procesoTecnico,
  'proceso-proyecto-6': proceso,
  'resultados-proyecto-6': resultados,
  'entregable-1-proyecto-6': entregable1,
  'entregable-2-proyecto-6': entregable2,
  'entregable-3-proyecto-6': entregable3,
  'resultados-mas-proyecto-6': resultadosMas,
};
