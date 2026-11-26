// =============================================================================
// CAPÍTULO 9 — Diseños y colecciones para perfiles específicos
// Figma: sección «PROYECTO 9» (309:442). Posiciones y textos de
// docs/figma-estructura.xml; colores, cortes de línea y alineaciones comprobados
// sobre una captura 1:1 de la sección (MCP get_screenshot, 24/11/2026).
//
// Animaciones: este capítulo no sale en el video del prototipo. Se sigue el estilo
// de los capítulos que sí salen (Wendy's e ITD, 1:50–3:06 del video del 24/11):
//   · Entre escenas: fundido cruzado (Dissolve de Figma, ~300 ms), sin desplazamientos.
//   · Inicio, Texto y Proceso: el mar (2 instancias de OLEAJE en y 637 / 738) cambia
//     de forma cada 0.4 s (ciclo de 1.2 s), igual que en el resto de capítulos.
//   · Lo demás está quieto (resultados y entregables son láminas estáticas).
// Estilos en scenes/_capitulo-9.scss (lo común en _arena.scss y _html-frame.scss).
// =============================================================================
import { pos, photo, deco, fadeWave, breadcrumb } from './helpers.js';
// PROVISIONAL: recortes de una captura de Figma (no había export de estas dos capas).
import pez from '../../assets/images/capitulo-9/colecciones-completas-alejandra-martinez-5-1.webp';
import motivoCorazones from '../../assets/images/capitulo-9/colecciones-completas-alejandra-martinez-10-1.webp';

import numero9 from '../../assets/images/capitulo-9/9.webp';
import perfil1 from '../../assets/images/capitulo-9/5-1.webp';
import perfil2 from '../../assets/images/capitulo-9/14-1.webp';
import perfil3 from '../../assets/images/capitulo-9/23-2.webp';
// Resultado 1 (colección 1: fondo marino en línea)
import paleta1 from '../../assets/images/capitulo-9/colecciones-completas-alejandra-martinez-1.webp';
import marino from '../../assets/images/capitulo-9/colecciones-completas-alejandra-martinez-3-1.webp';
import coral from '../../assets/images/capitulo-9/colecciones-completas-alejandra-martinez-4-1.webp';
import burbujas from '../../assets/images/capitulo-9/colecciones-completas-alejandra-martinez-6-1.webp';
// Resultado 2 (colección 2: pájaros de invierno)
import paleta2 from '../../assets/images/capitulo-9/colecciones-completas-alejandra-martinez-1-1.webp';
import pajaros from '../../assets/images/capitulo-9/colecciones-completas-alejandra-martinez-7-1.webp';
import elementos2 from '../../assets/images/capitulo-9/colecciones-completas-alejandra-martinez-8-1.webp';
// Resultado 3 (colección 3: geométrica)
import paleta3 from '../../assets/images/capitulo-9/colecciones-completas-alejandra-martinez-2-1.webp';
import modulo from '../../assets/images/capitulo-9/colecciones-completas-alejandra-martinez-9-1.webp';
import motivoHojas from '../../assets/images/capitulo-9/colecciones-completas-alejandra-martinez-11-1.webp';
import motivoRombos from '../../assets/images/capitulo-9/colecciones-completas-alejandra-martinez-12-1.webp';
// Entregables (patrones a pantalla completa)
import patrones1 from '../../assets/images/capitulo-9/9-1.webp';
import patrones2 from '../../assets/images/capitulo-9/18-1.webp';
import patrones3 from '../../assets/images/capitulo-9/28-2.webp';
// Mar: las mismas 3 variantes de OLEAJE del capítulo 1.
import oleaje1 from '../../assets/images/capitulo-1/oleaje-1.webp';
import oleaje2 from '../../assets/images/capitulo-1/oleaje-2.webp';
import oleaje3 from '../../assets/images/capitulo-1/oleaje-3.webp';

// En el XML la capa se llama «Diseño de colecciones»; en el Figma se lee «9. Diseño de colecciones».
const MIGA = '9. Diseño de colecciones';

/** Mar (dos instancias de OLEAJE en 637 y 738), como en los demás capítulos. */
const mar = () => `
  ${fadeWave('back', [oleaje1, oleaje3, oleaje2], 637)}
  ${fadeWave('front', [oleaje3, oleaje2, oleaje1], 738)}`;

/** Grupo de imágenes de una colección: en pantalla ancha cada una va en su sitio; en móvil, cuadrícula. */
const galeria = (label, items) => `
  <div class="c9-galeria" role="group" aria-label="${label}">
    ${items.join('')}
  </div>`;

/** Entregable: lámina de patrones que ocupa todo el frame. */
const entregable = ({ x = 0, y = 0, w, h, src, titulo, alt }) => `
  <div class="art" aria-hidden="true"></div>
  <div class="frame frame--html">
    <h2 class="sr-only">${titulo}</h2>
    ${photo({ x, y, w, h, src, alt, anim: 'fade', cls: 'c9-entregable' })}
  </div>`;

// --- INICIO - PROYECTO 9 (Figma 309:443) --------------------------------------
function inicio() {
  // El «9» (texto en Ragick en el Figma) va como imagen; el glifo ocupa x 124–441, y 141–538.
  return `
    <div class="art" aria-hidden="true">
      <div class="deco inicio-num-img" style="${pos(76, 141, 368)}" data-anim="fade">
        <img src="${numero9}" alt="" width="368" height="398" />
      </div>
      ${mar()}
    </div>

    <div class="frame frame--html">
      <p class="only-flow tx-eyebrow" data-anim="fade">Capítulo 9</p>
      <p class="fx tx-body" style="${pos(462, 148, 435)}" data-anim>
        <strong>Cliente: Cátedra de Exportación de Productos y Servicios</strong><br />Escuela Mónica Herrera, 2026
      </p>
      <h2 class="fx tx-display c9-titulo" style="${pos(462, 226, 606)}" data-anim>Diseño de<br />Colecciones</h2>
      <div class="fx tx-body" style="${pos(462, 444, 260)}" data-anim>
        <p class="font-bold">Proyecto Individual:</p>
        <p class="c9-equipo">Alejandra Martínez<br /><a href="mailto:alemar0605@gmail.com">alemar0605@gmail.com</a></p>
      </div>
    </div>`;
}

// --- TEXTO - PROYECTO 9 (Figma 309:459) ---------------------------------------
function texto() {
  return `
    <div class="art" aria-hidden="true">
      ${mar()}
    </div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">Diseño de colecciones: contexto, reto y metodología</h2>

      <article class="fx block-text" style="${pos(140, 255, 454)}" data-anim>
        <h3 class="tx-h2 block-text__title">Contexto</h3>
        <div class="tx-body tx-justify c9-parrafos">
          <p>
            Para Exportación de productos y servicios creé tres perfiles en tres países, cada uno con sus necesidades,
            rutinas y gustos, y diseñé para cada uno una colección de patrones aplicada a productos de su industria.
          </p>
          <p>
            Creé tres perfiles específicos, cada uno con su estilo de vida, preferencias visuales y espacio. Para cada
            uno diseñé una colección de elementos gráficos y la apliqué a objetos o productos que esa persona compraría.
          </p>
        </div>
      </article>

      <article class="fx block-text" style="${pos(788, 214, 487)}" data-anim>
        <h3 class="tx-h2 block-text__title">El reto</h3>
        <p class="tx-body tx-justify">
          Diseñar para el mundo exige entender a quien está al otro lado. ¿Cómo se ve una colección para un estudiante
          japonés de 16 años, una arquitecta británica y una diseñadora alemana?
        </p>
      </article>

      <article class="fx block-text" style="${pos(790, 411, 485)}" data-anim>
        <h3 class="tx-h2 block-text__title">Metodología</h3>
        <p class="tx-body tx-justify">
          Partí de cada perfil (estilo de vida, estatus, preferencias visuales y espacio asociado), estudié empresas
          líderes de su industria y trendboards de temporada, y de ahí construí cada colección: ilustración, paleta
          cromática y aplicación a producto.
        </p>
      </article>
    </div>`;
}

// --- PROCESO - PROYECTO 9 (Figma 309:472) -------------------------------------
function proceso() {
  return `
    <div class="art" aria-hidden="true">
      ${mar()}
    </div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}

      <section class="fx c9-proceso" style="${pos(89, 96, 565)}" data-anim>
        <h2 class="tx-h3 c9-proceso__title">El proceso...</h2>
        <ol class="tx-body tx-justify steps c9-pasos">
          <li><strong>Definir tres perfiles.</strong> Con necesidades, rutinas, gustos y un espacio asociado.</li>
          <li><strong>Crear una colección por perfil.</strong> Ilustraciones, paleta cromática y patrones pensados para esa persona.</li>
          <li><strong>Aplicar a producto.</strong> Cada patrón se llevó a objetos de la industria del perfil.</li>
        </ol>
      </section>

      ${galeria('Trendboards de los tres perfiles', [
        photo({ x: 94, y: 315, w: 385, h: 217, src: perfil1, anim: 'fade', alt: 'Perfil 1, trendboards: «wild abstraction» y «pet party», collages de patrones de referencia.' }),
        photo({ x: 504, y: 314, w: 387, h: 218, src: perfil2, anim: 'fade', alt: 'Perfil 2, trendboards: «Polka dots party» y «Winter woods», collages de patrones de referencia.' }),
        photo({ x: 916, y: 314, w: 385, h: 217, src: perfil3, anim: 'fade', alt: 'Perfil 3, trendboard: «Tropical Paradise», collage de ilustraciones tropicales.' }),
      ])}

      <article class="fx block-text c9-resultado" style="${pos(743, 578, 544)}" data-anim>
        <h3 class="tx-h2 block-text__title">Resultado:</h3>
        <p class="tx-body">
          Tres colecciones completas, una por perfil, cada una con sus ilustraciones, su paleta y su aplicación a producto.
        </p>
      </article>
    </div>`;
}

// --- RESULTADO 1 - PROYECTO 9 (Figma 309:494) ---------------------------------
function resultado1() {
  return `
    <div class="art" aria-hidden="true"></div>
    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">Colección 1: ilustraciones y paleta</h2>
      ${galeria('Colección 1: fondo marino en línea', [
        photo({ x: 64, y: 171, w: 615, h: 420, src: marino, anim: 'fade', alt: 'Ilustración en línea negra: un pez entre algas, corales y burbujas.' }),
        photo({ x: 679, y: 88, w: 288, h: 127, src: pez, anim: 'fade', alt: 'Pez en línea negra con ojos grandes.' }),
        photo({ x: 732, y: 241, w: 235, h: 218, src: coral, anim: 'fade', alt: 'Coral y alga en línea negra.' }),
        photo({ x: 755, y: 491, w: 212, h: 249, src: burbujas, anim: 'fade', alt: 'Tres burbujas en línea negra.' }),
        photo({ x: 1043, y: 264, w: 268, h: 261, src: paleta1, anim: 'fade', alt: 'Paleta de la colección: naranja, fucsia, amarillo y azul.' }),
      ])}
    </div>`;
}

// --- ENTREGABLE 1 - PROYECTO 9 (Figma 362:2636) -------------------------------
const entregable1 = () =>
  entregable({
    w: 1400, h: 790, src: patrones1, // «9 1» (1404 × 789): el export viene recortado al frame
    titulo: 'Colección 1: patrones',
    alt: 'Patrones de la colección 1: peces naranjas, corales amarillos y burbujas azules a color, y versiones en línea naranja, rosa y azul.',
  });

// --- RESULTADO 2 - PROYECTO 9 (Figma 309:509) ---------------------------------
function resultado2() {
  return `
    <div class="art" aria-hidden="true"></div>
    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">Colección 2: ilustraciones y paleta</h2>
      ${galeria('Colección 2: pájaros de invierno', [
        photo({ x: 649, y: 50, w: 268, h: 261, src: paleta2, anim: 'fade', alt: 'Paleta de la colección: beige, verde oliva, granate y café claro.' }),
        photo({ x: 55, y: 365, w: 862, h: 367, src: pajaros, anim: 'fade', alt: 'Dos ilustraciones de un pájaro entre ramas de pino, bayas y piñas: una en formas planas y otra con contornos.' }),
        photo({ x: 1002, y: 119, w: 319, h: 613, src: elementos2, anim: 'fade', alt: 'Elementos sueltos de la colección: pájaros, piñas con ramas de pino y bayas con hojas.' }),
      ])}
    </div>`;
}

// --- ENTREGABLE 2 - PROYECTO 9 (Figma 309:514) --------------------------------
// En el Figma hay un breadcrumb «ITD Bootcamp…» debajo de la imagen (no se ve): se omite.
const entregable2 = () =>
  entregable({
    w: 1400, h: 788, src: patrones2,
    titulo: 'Colección 2: patrones',
    alt: 'Patrones de la colección 2: pájaros, bayas, piñas y ramas de pino en verde oliva, granate y beige.',
  });

// --- RESULTADO 3 - PROYECTO 9 (Figma 309:519) ---------------------------------
function resultado3() {
  return `
    <div class="art" aria-hidden="true"></div>
    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">Colección 3: módulos y paleta</h2>
      ${galeria('Colección 3: geometría', [
        photo({ x: 43, y: 138, w: 588, h: 514, src: modulo, anim: 'fade', alt: 'Módulo de patrón geométrico simétrico en verde, rojo, coral y verde oscuro.' }),
        photo({ x: 737, y: 94, w: 204, h: 162, src: motivoCorazones, anim: 'fade', alt: 'Motivo de corazones rojos y verdes.' }),
        photo({ x: 750, y: 299, w: 178, h: 201, src: motivoRombos, anim: 'fade', alt: 'Motivo de rombos verdes y hojas verde oscuro.' }),
        photo({ x: 750, y: 543, w: 181, h: 152, src: motivoHojas, anim: 'fade', alt: 'Motivo de hojas verde oscuro alrededor de un rectángulo rojo.' }),
        photo({ x: 1047, y: 268, w: 270, h: 263, src: paleta3, anim: 'fade', alt: 'Paleta de la colección: verde azulado, coral, rojo y verde oscuro.' }),
      ])}
    </div>`;
}

// --- ENTREGABLE 3 - PROYECTO 9 (Figma 309:524) --------------------------------
const entregable3 = () =>
  entregable({
    w: 1400, h: 790, src: patrones3, // «28 2» (1416 × 797 en x -16): export recortado al frame
    titulo: 'Colección 3: patrones',
    alt: 'Patrones de la colección 3: mosaicos geométricos en verde, rojo, coral y verde oscuro.',
  });

/** slug de la escena (sale del nombre del frame) → plantilla. */
export const CAPITULO_9 = {
  'inicio-proyecto-9': inicio,
  'texto-proyecto-9': texto,
  'proceso-proyecto-9': proceso,
  'resultado-1-proyecto-9': resultado1,
  'entregable-1-proyecto-9': entregable1,
  'resultado-2-proyecto-9': resultado2,
  'entregable-2-proyecto-9': entregable2,
  'resultado-3-proyecto-9': resultado3,
  'entregable-3-proyecto-9': entregable3,
};
