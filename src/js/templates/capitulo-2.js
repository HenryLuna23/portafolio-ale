// =============================================================================
// CAPÍTULO 2 — DrinkDer: Gamificación dentro de Barlleno App
// Figma: sección «PROYECTO 2». Posiciones y textos leídos de cada frame por MCP
// (23/11/2026); «RESULTADO» (500:1174) medido sobre el video del prototipo.
//
// Animaciones (video del prototipo, docs/video-prototipo-2026-11-23.md):
//   · Entre escenas: fundido cruzado (Dissolve de Figma, ~300 ms), sin desplazamientos.
//   · Inicio: el mar (OLEAJE) cambia de forma cada 0.4 s (ciclo de 1.2 s).
//   · Resultado final: la niña pulsa el botón rojo.
//   · Resultado: los cuadros pasan a degradado azul y los círculos se encienden.
//   · Lo demás está quieto en el prototipo.
// Estilos en scenes/_capitulo-2.scss (y lo común con el capítulo 3 en _arena.scss).
// =============================================================================
import { pos, photo, deco, fadeWave, breadcrumb, arena, sombra, lamina } from './helpers.js';

import arenaImg from '../../assets/images/capitulo-2/arena.webp';
// OLEAJE PLANO: sus 3 variantes («agua default 1 (1)…(3)», exports 26/11).
import agua1 from '../../assets/images/capitulo-2/agua-1.webp';
import agua2 from '../../assets/images/capitulo-2/agua-2.webp';
import agua3 from '../../assets/images/capitulo-2/agua-3.webp';
import manchaDamero from '../../assets/images/capitulo-2/mancha-damero.webp';
// Resultado (Figma 500:1174): el fondo completo en sus 3 variantes (exports 26/11):
// 1 cuadros oscuros · 2 cuadros azules y círculos · 3 círculos con otro tamaño.
import damero1 from '../../assets/images/capitulo-2/resultado-damero-1.webp';
import damero2 from '../../assets/images/capitulo-2/resultado-damero-2.webp';
import damero3 from '../../assets/images/capitulo-2/resultado-damero-3.webp';
import ninaCana from '../../assets/images/capitulo-2/nina-cana.webp';
import tablaPreguntas from '../../assets/images/capitulo-2/tabla-preguntas.webp';
import ninaAsoma from '../../assets/images/capitulo-2/nina-asoma.webp';
import estrellaDorada from '../../assets/images/capitulo-2/estrella-dorada.webp';
import hoja1 from '../../assets/images/capitulo-2/hoja-1.webp';
import hoja2 from '../../assets/images/capitulo-2/hoja-2.webp';
import hoja3 from '../../assets/images/capitulo-2/hoja-3.webp';
import hoja4 from '../../assets/images/capitulo-2/hoja-4.webp';
import marcoRecuadro from '../../assets/images/capitulo-2/marco-recuadro.webp';
import copa from '../../assets/images/capitulo-2/copa.webp';
import cartaBlanca from '../../assets/images/capitulo-2/carta-blanca.webp';
import cartaRoja from '../../assets/images/capitulo-2/carta-roja.webp';
import cartaCorazon from '../../assets/images/capitulo-2/carta-corazon.webp';
import botellaRoseta from '../../assets/images/capitulo-2/botella-roseta.webp';
import botellas from '../../assets/images/capitulo-2/botellas.webp';
import preguntasPrototipo from '../../assets/images/capitulo-2/preguntas-prototipo.webp';
import pantallaInicio from '../../assets/images/capitulo-2/pantalla-inicio.webp';
import pantallaSalir from '../../assets/images/capitulo-2/pantalla-salir.webp';
import pantallaMatch from '../../assets/images/capitulo-2/pantalla-match.webp';
import ninaDuda from '../../assets/images/capitulo-2/nina-duda.webp';
import qrDrinkder from '../../assets/images/capitulo-2/qr-drinkder.webp';
// La niña del botón: antes de apretar («image 66») y apretando («image 67»).
import botonAntes from '../../assets/images/capitulo-2/boton-antes.webp';
import botonAprieta from '../../assets/images/capitulo-2/boton-aprieta.webp';
import celular from '../../assets/images/capitulo-2/celular-drinkder.webp'; // INICIO 1 + marco (image 14)
// Mar: las mismas 3 variantes de OLEAJE del capítulo 1.
import oleaje1 from '../../assets/images/capitulo-1/oleaje-1.webp';
import oleaje2 from '../../assets/images/capitulo-1/oleaje-2.webp';
import oleaje3 from '../../assets/images/capitulo-1/oleaje-3.webp';

const MIGA = '2. DrinkDer: Gamificación dentro de Barlleno App';

/** Hoja dorada sobre su sombra (en el prototipo están quietas). */
const hoja = ({ x, y, w, src, sx, sy, sw, sh }) => `
  ${sombra({ x: sx, y: sy, w: sw, h: sh })}
  ${deco({ x, y, w, src, anim: 'fade' })}`;

/**
 * Fondo OLEAJE PLANO (Figma 481:1091) de «Texto»: el agua cambia de forma como el mar,
 * pasando por sus 3 variantes con el mismo fundido que OLEAJE (cada forma se ve 0.25 s y
 * la siguiente aparece ENCIMA en 0.15 s; ciclo de 1.2 s, video del prototipo). Las
 * imágenes son opacas, así que nunca se ven dos a la vez.
 */
const oleajePlanoVivo = () => `
  <div class="deco wave-fade oleaje-plano-vivo" style="${pos(0, 0, 1400)}" data-anim="fade">
    ${[agua1, agua2, agua3].map((src, i) => `<img class="wave-fade__v wave-fade__v--${i + 1}" src="${src}" alt="" width="1400" height="790" decoding="async" />`).join('')}
  </div>`;

/** Paso numerado («01 · Título · texto»). */
const paso = ({ x, y, w, n, titulo, texto, ink = false, cls = '' }) => `
  <article class="fx paso ${ink ? 'paso--ink' : ''} ${cls}" style="${pos(x, y, w)}" data-anim>
    <p class="tx-num" aria-hidden="true">${n}</p>
    <h3 class="tx-h3"><span class="sr-only">${n}. </span>${titulo}</h3>
    <p class="tx-body tx-justify">${texto}</p>
  </article>`;

// --- INICIO - PROYECTO 2 (Figma 145:320) --------------------------------------
function inicio() {
  return `
    <div class="art" aria-hidden="true">
      ${arena(arenaImg)}
      <p class="deco inicio-num inicio-num--2" style="${pos(113, 108, 300)}" data-anim="fade">2</p>
      ${deco({ x: 641, y: 404, w: 415, src: ninaCana, anim: 'fade' })}
      <!-- Mar (video del prototipo, 0:44): ciclo de 1.2 s; (atrás, delante) recorre
           (oleaje 1, 3) → (3, 2) → (2, 1). La 2 es la ola clara que «sube». -->
      ${fadeWave('back', [oleaje1, oleaje3, oleaje2], 637)}
      ${fadeWave('front', [oleaje3, oleaje2, oleaje1], 738)}
    </div>

    <div class="frame frame--html">
      <p class="only-flow tx-eyebrow" data-anim="fade">Capítulo 2</p>
      <h2 class="fx tx-cream" style="${pos(462, 186, 795)}" data-anim>
        <span class="tx-display block">DrinkDer:</span>
        <span class="tx-h2 block inicio-sub">Gamificación dentro de Barlleno App</span>
      </h2>

      <div class="fx tx-body ink" style="${pos(462, 404, 260)}" data-anim>
        <p class="font-bold">Proyecto individual:</p>
        <p class="inicio-team">Alejandra Martínez<br /><a href="mailto:alemar0605@gmail.com">alemar0605@gmail.com</a></p>
      </div>

      <p class="fx tx-body ink" style="${pos(1046, 435, 200)}" data-anim>
        <strong>Cliente:</strong> Barlleno<br />El Salvador, 2026
      </p>
    </div>`;
}

// --- TEXTO - PROYECTO 2 (Figma 145:341) ---------------------------------------
function texto() {
  return `
    <div class="art" aria-hidden="true">
      ${oleajePlanoVivo()}
      ${deco({ x: 284, y: 83, w: 1115, src: manchaDamero, cls: 'mancha', anim: 'fade' })}
    </div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">DrinkDer: contexto, reto y usuario</h2>

      <article class="fx block-text" style="${pos(107, 95, 532)}" data-anim>
        <h3 class="tx-h2 block-text__title">Contexto</h3>
        <p class="tx-body tx-justify">
          Drinkder es un juego tipo “¿qué prefieres?” dentro de la app de Barlleno. La persona responde ocho preguntas
          de preferencia sensorial y recibe un match con una botella específica del catálogo, lista para agregar al carrito.
        </p>
      </article>

      <article class="fx block-text" style="${pos(107, 285, 417)}" data-anim>
        <h3 class="tx-h2 block-text__title">El reto</h3>
        <div class="tx-body tx-justify">
          <p>
            La gamificación de la app necesitaba renovarse. Detrás había una oportunidad más grande: quien no distingue
            un Malbec de un Carménère suele pedir
          </p>
          <!-- En el Figma este tramo es más angosto para no pisar la mancha. -->
          <p class="reto2__angosto">
            siempre lo mismo o abandonar la decisión, y eso reduce el descubrimiento del catálogo y limita el ticket
            promedio. Cambié el concepto por completo, enfocado en lo que el usuario realmente buscaba.
          </p>
        </div>
      </article>

      <article class="fx block-text" style="${pos(997, 503, 329)}" data-anim>
        <h3 class="tx-h2 block-text__title ink">Usuario</h3>
        <p class="tx-body tx-justify">
          Adultos de alto poder adquisitivo que buscan una experiencia premium y curada, no un examen de sommelier.
          Deciden por gusto y sensación, no por terminología como tanino, acidez o varietal.
        </p>
      </article>
    </div>`;
}

// --- PROCESO - PROYECTO 2 (Figma 145:353) -------------------------------------
function proceso() {
  return `
    <div class="art" aria-hidden="true">
      ${arena(arenaImg)}
      ${deco({ x: -15, y: 494, w: 159, src: ninaAsoma, cls: 'asoma', anim: 'fade' })}
      ${sombra({ x: 503, y: 659, w: 199, h: 93 })}
      ${deco({ x: 467, y: 488, w: 269, src: estrellaDorada, anim: 'fade' })}
      ${hoja({ x: 681, y: 259, w: 180, src: hoja2, sx: 710, sy: 460, sw: 121, sh: 46 })}
      ${hoja({ x: 879, y: 266, w: 201, src: hoja3, sx: 958, sy: 355, sw: 121, sh: 54 })}
      ${hoja({ x: 1151, y: 351, w: 163, src: hoja1, sx: 1193, sy: 428, sw: 121, sh: 54 })}
      ${sombra({ x: 672, y: 298, w: 121, h: 57 })}
    </div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">DrinkDer: proceso</h2>

      ${photo({ x: 78, y: 71, w: 263, h: 239, src: tablaPreguntas, anim: 'zoom', cls: 'fx-radius', alt: 'Tabla con las ocho preguntas de Drinkder (aromas, cuerpo, dulzor, ocasión, clima, maridaje, personalidad y origen), sus dos opciones y los atributos del catálogo que pondera cada una.' })}

      ${paso({
        x: 379, y: 85, w: 882, n: '01', titulo: 'Construcción de la propuesta',
        texto: 'Definí contexto, objetivo, público, mecánica, preguntas, lógica de matching, tono, flujo de pantallas, roadmap y KPIs.',
      })}

      ${paso({
        x: 132, y: 342, w: 418, n: '02', titulo: 'Mecánica y Matching', ink: true,
        texto: 'Las ocho preguntas cubren aromas, cuerpo, dulzor, ocasión, clima, maridaje, personalidad y origen. Cada respuesta pondera atributos del catálogo, así el match tiene base real.',
      })}

      <section class="fx block-text" style="${pos(861, 460, 484)}" data-anim>
        <h3 class="tx-h2 block-text__title ink">Proceso de diseño</h3>
        <ol class="ucd-fx ucd-fx--ink" aria-label="Etapas del proceso de diseño">
          <li>Observar la propuesta existente</li>
          <li>Definir los requisitos de la propuesta</li>
          <li>Diseñar soluciones.</li>
          <li>Validar de acuerdo al cliente</li>
        </ol>
        <p class="tx-body tx-justify">
          La idea central era convertir una decisión técnica en una decisión sensorial y lúdica: la persona nunca
          necesita saber de vinos para encontrar el suyo.
        </p>
      </section>
    </div>`;
}

// --- FOTOGRAFÍAS - PROYECTO 2 (Figma 145:372) ---------------------------------
function fotografias() {
  const card = lamina(
    { x: 50, y: 114, w: 1301, h: 480, cls: 'lamina--tarjeta', label: 'Ilustraciones de la interfaz de Drinkder: cartas con corazón, copa derramada, botella con roseta, cartas blanca y roja, y botellas acostadas.' },
    (p) => `
      ${p({ x: 70, y: 144, w: 1260, src: marcoRecuadro, cls: 'pieza--marco' })}
      ${p({ x: 102, y: 170, w: 276, src: cartaCorazon })}
      ${p({ x: 431, y: 184, w: 305, src: copa })}
      ${p({ x: 431, y: 419, w: 162, src: cartaRoja })}
      ${p({ x: 595, y: 419, w: 162, src: cartaBlanca })}
      ${p({ x: 778, y: 163, w: 190, src: botellaRoseta })}
      ${p({ x: 996, y: 246, w: 346, src: botellas })}`,
  );

  return `
    <div class="art" aria-hidden="true">
      ${arena(arenaImg)}
    </div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">DrinkDer: interfaz ilustrada</h2>
      ${card}
      <article class="fx paso paso--fila paso--ink" style="${pos(451, 637, 500)}" data-anim>
        <p class="tx-num" aria-hidden="true">03</p>
        <div>
          <h3 class="tx-h3"><span class="sr-only">03. </span>Interfaz ilustrada</h3>
          <p class="tx-body tx-justify">Una estética ilustrada que vuelve el juego cálido, curado y fácil de recorrer.</p>
        </div>
      </article>
    </div>

    <!-- Video (0:45): las hojas doradas van DELANTE de la tarjeta, en sus esquinas. -->
    <div class="art art--frente" aria-hidden="true">
      ${hoja({ x: 70, y: 546, w: 142, src: hoja4, sx: 59, sy: 585, sw: 121, sh: 57 })}
      ${hoja({ x: 1169, y: 502, w: 163, src: hoja1, sx: 1211, sy: 579, sw: 121, sh: 54 })}
    </div>`;
}

// --- FOTOGRAFÍAS 2 - PROYECTO 2 (Figma 233:185) -------------------------------
function fotografias2() {
  return `
    <div class="art" aria-hidden="true">
      ${arena(arenaImg)}
      ${hoja({ x: 814, y: 522, w: 298, src: hoja4, sx: 791, sy: 604, sw: 254, sh: 119 })}
      ${sombra({ x: 1085, y: 629, w: 202, h: 95 })}
      ${deco({ x: 1075, y: 395, w: 273, src: ninaDuda, anim: 'fade' })}
    </div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">DrinkDer: prototipo</h2>
      ${photo({ x: 59, y: 124, w: 277, h: 303, src: pantallaInicio, cls: 'fx-radius-lg', alt: 'Pantallas de inicio de Drinkder («¿Listo para jugar?») e instrucciones del juego.' })}
      ${photo({ x: 353, y: 124, w: 172, h: 303, src: pantallaSalir, cls: 'fx-radius', alt: 'Pantalla de confirmación «¿Seguro que quieres salir?».' })}
      ${photo({ x: 542, y: 124, w: 266, h: 291, src: pantallaMatch, cls: 'fx-radius', alt: 'Resultado completo «Tu match es…» con la botella recomendada y pantalla «Tu match te estará esperando».' })}

      <figure class="fx caption-fig" style="${pos(59, 456, 755)}" data-anim="up">
        <img class="fx-radius-lg" src="${preguntasPrototipo}" alt="Las ocho preguntas de Drinkder diagramadas en pantallas del prototipo." width="1447" height="401" loading="lazy" decoding="async" />
        <figcaption class="tx-body">Preguntas diagramadas en prototipo</figcaption>
      </figure>

      ${paso({
        x: 843, y: 292, w: 222, n: '04', titulo: 'Prototipo en figma', ink: true,
        texto: 'Construí el flujo completo, desde el inicio de la aplicación hasta el resultado.',
      })}
    </div>`;
}

// --- Celular + QR (Resultado final y Resultado comparten posición) -------------
const celularYQr = () => `
  <figure class="fx device dz-celular" style="${pos(129, 95, 293)}" data-anim="up">
    <img class="fx-photo" src="${celular}" width="293" height="600" style="--r:293/600"
         alt="Prototipo final de Drinkder en un celular: «¿Listo para jugar? Presiona un botón», con los botones de no y me gusta." decoding="async" />
    <figcaption class="device__caption tx-body">Prototipo final funcional</figcaption>
  </figure>
  ${photo({ x: 387, y: 412, w: 220, h: 220, src: qrDrinkder, anim: 'zoom', cls: 'fx-qr dz-qr', alt: 'Código QR para abrir el prototipo de Drinkder.' })}`;

// --- RESULTADO FINAL - PROYECTO 2 (Figma 145:392 + 500:1174) — UNA sola escena ------
// La niña aprieta el botón y, sin tocar ninguna tecla, la escena corta al «Resultado»
// (Figma 500:1174). El celular y el QR no se mueven. El fondo del Resultado son los 3
// exports del componente: el agua queda quieta y solo cambian cuadros y círculos.
// La niña del botón va al 80 % del Figma (pedido 26/11), apoyada en la misma esquina
// de abajo a la derecha (antes 782, 314 · 534 px).
function resultadoFinal() {
  return `
    <div class="art" aria-hidden="true">
      ${arena(arenaImg, { x: -271, y: 85, w: 1937, h: 742 })}
      <div class="deco boton" style="${pos(889, 409, 427)}" data-anim="fade">
        <img class="boton__antes" src="${botonAntes}" alt="" width="1068" height="980" decoding="async" />
        <img class="boton__aprieta" src="${botonAprieta}" alt="" width="1106" height="962" decoding="async" />
      </div>

      <!-- Resultado: fondo completo (agua QUIETA, damero, círculos y destellos) en sus 3
           variantes; solo cambian los cuadros y los círculos. -->
      <div class="c2-fase2">
        <!-- Copia que se estira a lo ancho SOLO para rellenar los costados en pantallas
             anchas (js/sangrado.js); el damero de encima no se deforma, así las casillas
             no se corren debajo del texto «Resultado». -->
        <div class="deco damero-fondo" style="${pos(0, 0, 1407, 794)}">
          <img src="${damero2}" alt="" width="2814" height="1588" decoding="async" />
        </div>
        <div class="deco damero" style="${pos(0, 0, 1407, 794)}">
          <img class="damero__v damero__v--1" src="${damero1}" alt="" width="2814" height="1588" decoding="async" />
          <img class="damero__v damero__v--2" src="${damero2}" alt="" width="2814" height="1588" decoding="async" />
          <img class="damero__v damero__v--3" src="${damero3}" alt="" width="2814" height="1588" decoding="async" />
        </div>
      </div>
    </div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">DrinkDer: prototipo final y resultado</h2>
      ${celularYQr()}
      <article class="fx block-text c2-fase2" style="${pos(973, 452, 350)}">
        <h3 class="tx-h2 block-text__title ink">Resultado:</h3>
        <p class="tx-body ink tx-justify">
          Un flujo funcional y estable en Figma que muestra cómo funcionaría el juego de inicio a fin, junto con una
          propuesta documentada para implementarlo por fases y medirlo con cuatro indicadores: tasa de finalización,
          conversión después del match, tiempo promedio de juego y repetición de uso.
        </p>
      </article>
    </div>`;
}

/** slug de la escena (sale del nombre del frame) → plantilla. */
export const CAPITULO_2 = {
  'inicio-proyecto-2': inicio,
  'texto-proyecto-2': texto,
  'proceso-proyecto-2': proceso,
  'fotografias-proyecto-2': fotografias,
  'fotografias-2-proyecto-2': fotografias2,
  'resultado-final-proyecto-2': resultadoFinal,
};
