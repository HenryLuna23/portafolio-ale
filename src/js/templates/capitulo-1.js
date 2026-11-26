// =============================================================================
// CAPÍTULO 1 — TABOT: Análisis y rediseño de la experiencia del chatbot en la banca
// Figma: sección «PROYECTO 1». Textos y posiciones copiados de cada frame.
//
// Animaciones (según el video de referencia del prototipo):
//   Inicio   → barco que se enciende (sin luz → con luz y niña), botellas flotando, olas.
//   Inicio → Texto: «Elevación» (Figma 91:48, CONTEXTO): una botella sube del mar,
//            brilla, se vuelve blanca y se convierte en estrella. Luego entran los textos.
//   Texto ↔ Proceso: la misma estrella viaja del centro a la esquina superior derecha.
//   Proceso  → niña pescando en el barco (variantes PESCA 1-3).
// La estrella y la elevación viven en una capa persistente (props), fuera de las
// escenas, para que no se corten al cambiar de una a otra. Ver scenes/_capitulo-1.scss.
// =============================================================================
import { pos, placeholder, photo, deco, waves, backWave, frontWave, fadeWave, breadcrumb } from './helpers.js';

import barcoSinLuz from '../../assets/images/capitulo-1/barco-sin-luz.webp';
import barcoSolo from '../../assets/images/capitulo-1/barco-solo.webp';
import barcoYLuz from '../../assets/images/capitulo-1/barco-y-luz.webp';
import pesca1 from '../../assets/images/capitulo-1/pesca-1.webp';
import pesca2 from '../../assets/images/capitulo-1/pesca-2.webp';
import pesca3 from '../../assets/images/capitulo-1/pesca-3.webp';
import salida from '../../assets/images/capitulo-1/salida.webp';
import botella from '../../assets/images/capitulo-1/botella.webp';
import botellaEstrella from '../../assets/images/capitulo-1/botella-estrella.webp';
import botellaBlanca from '../../assets/images/capitulo-1/botella-blanca.webp';
import estrella from '../../assets/images/capitulo-1/estrella.webp';
import starBottle from '../../assets/images/capitulo-1/star-bottle.webp';
import bottle from '../../assets/images/capitulo-1/bottle.webp';
import bottle2 from '../../assets/images/capitulo-1/bottle-2.webp';
import bottle3 from '../../assets/images/capitulo-1/bottle-3.webp';
import bottle5 from '../../assets/images/capitulo-1/bottle-5.webp';
import fotoMenuActual from '../../assets/images/capitulo-1/p1-tabot-ppt-final-1.webp';
// Resultados y Segundos resultados (extraídas de los SVG exportados de Figma, en WebP).
import fotoPrototipo from '../../assets/images/capitulo-1/p1-prototipo-final.webp';
import fotoQr from '../../assets/images/capitulo-1/p1-qr.webp';
import fotoChat from '../../assets/images/capitulo-1/p1-chat.webp'; // PROT = CHAT 1 + marco CEL
import fotoMenuSeleccion from '../../assets/images/capitulo-1/p1-menu-seleccion.webp';
import fotoModoEmergencia from '../../assets/images/capitulo-1/p1-modo-emergencia.webp';
import fotoFg2Mesa from '../../assets/images/capitulo-1/p1-tabot-ppt-final-1-1.webp';
import fotoFg3Sala from '../../assets/images/capitulo-1/p1-tabot-ppt-final-2-1.webp';
import fotoValPostits from '../../assets/images/capitulo-1/p1-tabot-ppt-final-3-1.webp';
import fotoFg3Ejercicio from '../../assets/images/capitulo-1/p1-tabot-ppt-final-4-1.webp';
import fotoFg3Pregunta from '../../assets/images/capitulo-1/p1-tabot-ppt-final-5-1.webp';
import fotoFg2Boceto from '../../assets/images/capitulo-1/p1-tabot-ppt-final-6-1.webp';
import fotoValLlamada from '../../assets/images/capitulo-1/p1-tabot-ppt-final-7-1.webp';
// MAR: las 3 formas del componente OLEAJE de Figma (Property 1=Default, Variant2,
// Variant3). Default = design-exports/OLEAJE-1.png, Variant3 = design-exports/OLEAJE.png.
// Variant2 es PROVISIONAL (la Default desplazada media cresta): reemplazar
// ola-variant2.webp por el export real del nodo 26:146.
// INICIO (TABOT): las 3 variantes reales de OLEAJE exportadas de Figma
// (src/assets/images/capitulo-1/oleaje 1, 2 y 3.svg → .webp).
import oleaje1 from '../../assets/images/capitulo-1/oleaje-1.webp';
import oleaje2 from '../../assets/images/capitulo-1/oleaje-2.webp';
import oleaje3 from '../../assets/images/capitulo-1/oleaje-3.webp';
import olaDefault from '../../assets/images/capitulo-1/ola-default.webp';
import olaVariant2 from '../../assets/images/capitulo-1/ola-variant2.webp';
import olaVariant3 from '../../assets/images/capitulo-1/ola-variant3.webp';

// Cada capa recorre las 3 formas; la trasera empieza en Variant3 y la delantera
// en Default, como las instancias del Figma.
// Orden pedido por Alejandra para Inicio:
//   paso 1 → detrás oleaje 3, delante oleaje 2
//   paso 2 → detrás oleaje 1, delante oleaje 3
//   paso 3 → detrás oleaje 2, delante oleaje 1   (y vuelve al paso 1)
const OLAS_INICIO = {
  back: [oleaje3, oleaje1, oleaje2],
  front: [oleaje2, oleaje3, oleaje1],
};

// Resto de escenas del capítulo: mismo oleaje y orden que Inicio, a la altura de
// antes (no tapa el barco). Video del prototipo (23/11): el mismo ciclo de 1.2 s
// que Inicio (antes iban al doble de lento, `.wave-fade--lento`).
const olaAtras = () => fadeWave('back', OLAS_INICIO.back, 637);
const olaDelante = () => fadeWave('front', OLAS_INICIO.front, 738);

const OLAS = {
  back: [olaVariant3, olaDefault, olaVariant2],
  front: [olaDefault, olaVariant2, olaVariant3],
};
const MIGA = '1. TABOT: Análisis y rediseño de la experiencia del chatbot en la banca';

// --- INICIO - PROYECTO 1 (Figma 5:3) ------------------------------------------
function inicio() {
  // Barco: las 3 capas comparten origen (esquina superior izquierda) y escala.
  // «con luz» es más grande porque incluye el resplandor del farol.
  const barco = `
    <div class="barco">
      <img class="barco__sin-luz" src="${barcoSinLuz}" alt="" width="306" height="197" />
      <img class="barco__solo" src="${barcoSolo}" alt="" width="306" height="197" />
      <img class="barco__luz" src="${barcoYLuz}" alt="" width="353" height="255" />
    </div>`;

  return `
    <div class="art" aria-hidden="true">
      ${deco({ x: 976, y: 529, w: 68, src: bottle, cls: 'float', style: '--fd:3.4s;--fdl:-.4s' })}
      ${deco({ x: 1215, y: 538, w: 100, src: bottle5, cls: 'float float--tilt', style: '--fd:3.9s;--fdl:-1.2s;--rot:17deg' })}
      ${deco({ x: 479, y: 529, w: 138, src: bottle3, cls: 'float', style: '--fd:4.2s;--fdl:-2s' })}
      ${fadeWave('back', OLAS_INICIO.back, 587)}
      ${deco({ x: 554, y: 541, w: 306, cls: 'float float--boat', inner: barco, style: '--fd:4.6s' })}
      ${deco({ x: 84, y: 602, w: 119, src: bottle, cls: 'float', style: '--fd:3.7s;--fdl:-.9s' })}
      ${deco({ x: 684, y: 657, w: 90, src: bottle2, cls: 'float', style: '--fd:3.2s;--fdl:-1.6s' })}
      ${deco({ x: 1118, y: 617, w: 187, src: starBottle, cls: 'float float--glow', style: '--fd:4s;--fdl:-2.4s' })}
      <p class="deco inicio1__num" style="${pos(212, 99, 231)}" data-anim="up">1</p>
      ${fadeWave('front', OLAS_INICIO.front, 688)}
    </div>

    <div class="frame frame--html">
      <p class="only-flow tx-eyebrow inicio1__eyebrow" data-anim="fade">Capítulo 1</p>
      <h2 class="fx inicio1__title" style="${pos(462, 186, 795)}" data-anim>
        <span class="tx-display block">TABOT:</span>
        <span class="tx-h2 block inicio1__subtitle">Análisis y rediseño de la experiencia del<br class="only-frame" /> chatbot en la banca</span>
      </h2>

      <div class="fx inicio1__team tx-body" style="${pos(462, 404, 470)}" data-anim>
        <p class="font-bold">Equipo de trabajo:</p>
        <div class="team">
          <p>Alejandra Martínez<br /><a href="mailto:alemar0605@gmail.com">alemar0605@gmail.com</a></p>
          <span class="team__divider" aria-hidden="true"></span>
          <p>Marcela Cerritos<br /><a href="mailto:marcecerritos22@gmail.com">marcecerritos22@gmail.com</a></p>
        </div>
      </div>

      <p class="fx tx-body" style="${pos(1048, 433, 200)}" data-anim>
        <strong>Cliente:</strong> Banco Agrícola<br />El Salvador, 2026
      </p>
    </div>`;
}

// --- TEXTO - PROYECTO 1 (Figma 87:59) -----------------------------------------
// La estrella del centro es la de la capa persistente (props).
function texto() {
  return `
    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">TABOT: contexto, reto y usuario</h2>

      <article class="fx block-text" style="${pos(110, 119, 484)}" data-anim>
        <h3 class="tx-h2 block-text__title">Contexto</h3>
        <p class="tx-body tx-justify">
          Tabot es el asistente virtual del Banco Agrícola en WhatsApp y en su sitio web. Junto a Marcela Cerritos
          investigamos cómo lo usan las personas y por qué muchas lo evitan, y propusimos un rediseño completo de su
          experiencia conversacional, validado con usuarios, especialistas y el propio banco.
        </p>
      </article>

      <article class="fx block-text" style="${pos(107, 435, 417)}" data-anim>
        <h3 class="tx-h2 block-text__title">El reto</h3>
        <p class="tx-body tx-justify">
          En nuestra encuesta (n=212), el 92.7% de los clientes del banco usa banca móvil o en línea, pero el 68.2% de
          las personas encuestadas no conoce a Tabot y solo el 25.2% ha interactuado con él. Quienes llegan se topan con
          menús rígidos, sin lenguaje natural ni modo de emergencia, y terminan llamando al call center. El problema no
          era técnico: el bot funciona, pero choca con la forma en que las personas piden ayuda.
        </p>
      </article>

      <article class="fx block-text" style="${pos(897, 451, 417)}" data-anim>
        <h3 class="tx-h2 block-text__title">Usuario</h3>
        <div class="tx-body">
          <p class="font-bold">Usuarios y clientes del Banco Agrícola:</p>
          <ul class="bullets">
            <li><strong>Frecuente:</strong> usa la banca móvil a diario, quiere atajos y se frustra si el bot le repite datos.</li>
            <li><strong>Ocasional:</strong> prefiere explorar sin presión y abandona si le piden demasiados pasos.</li>
            <li><strong>Urgente:</strong> llega en estado de pánico (fraude, pérdida) y se va si no ve salida rápido.</li>
          </ul>
        </div>
      </article>
    </div>`;
}

// --- PROCESO - PROYECTO 1 (Figma 120:68) --------------------------------------
function proceso() {
  // PESCA: 3 variantes alineadas por el barco (medido sobre los exports @3x, escala 0.2).
  const pesca = `
    <div class="pesca">
      <img class="pesca__v pesca__v--1" src="${pesca1}" alt="" width="432" height="368" />
      <img class="pesca__v pesca__v--2" src="${pesca2}" alt="" width="474" height="414" />
      <img class="pesca__v pesca__v--3" src="${pesca3}" alt="" width="471" height="422" />
    </div>`;

  return `
    <div class="art" aria-hidden="true">
      ${olaAtras()}
      ${deco({ x: 158, y: 500, w: 310, cls: 'float float--boat', inner: pesca, anim: 'up', style: '--fd:4.6s' })}
      ${olaDelante()}
    </div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}

      <section class="fx block-text" style="${pos(87, 97, 484)}" data-anim>
        <h2 class="tx-h2 block-text__title">User Centered Design</h2>
        <ol class="ucd-fx" aria-label="Etapas del diseño centrado en el usuario">
          <li>Entender el contexto de uso.</li>
          <li>Definir requerimientos del usuario</li>
          <li>Diseñar soluciones.</li>
          <li>Medir de acuerdo a los requerimientos</li>
        </ol>
        <p class="tx-body tx-justify">
          La investigación combinó encuesta, entrevistas, evaluación heurística, benchmark de referentes y focus
          groups, con una muestra total de 252 personas.
        </p>
      </section>

      <ol class="fx steps tx-body tx-justify" style="${pos(833, 387, 484)}" data-anim>
        <li><strong>Analizar el contexto:</strong> Entendimos el uso real del bot y las barreras que enfrentan las personas.</li>
        <li><strong>Definir requisitos:</strong> Ordenamos la evidencia en matrices de vaciado, la cruzamos entre fuentes y priorizamos nueve áreas de oportunidad. El modo emergencia fue la prioridad crítica.</li>
        <li><strong>Diseñar soluciones:</strong> Reemplazamos el menú de seis ramas por tres puertas según lo que la persona viene a hacer, sumamos un modo emergencia siempre disponible, una autenticación que escala según el riesgo de la gestión y un manual de narrativa con la voz de un “Guía Amigable”.</li>
        <li><strong>Evaluar:</strong> Construimos un prototipo de alta fidelidad que simula WhatsApp, con seis escenarios de prueba, y lo validamos con usuarios reales, especialistas y el banco.</li>
      </ol>
    </div>`;
}

// --- FOTOGRAFÍAS - PROYECTO 1 (Figma 128:128) ---------------------------------
function fotografias() {
  const col = (x, w, caption, captionY, imgs) => `
    <figure class="fx gallery-col" style="${pos(x, 86, w)}" data-anim="up">
      ${imgs.map(([y, h, src, alt]) => photo({ x: 0, y, w, h, src, alt, anim: 'none' })).join('')}
      <figcaption class="gallery-col__caption tx-body" style="--cy:${captionY}">${caption}</figcaption>
    </figure>`;

  return `
    <div class="art" aria-hidden="true">${olaAtras()}${olaDelante()}</div>
    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">TABOT: fotografías del proceso</h2>
      ${col(59, 356, 'Menú actual de TABOT', 625, [
        [0, 615, fotoMenuActual, 'Captura de WhatsApp con el menú actual de seis opciones de Tabot en Banco Agrícola'],
      ])}
      ${col(440, 356, 'FOCUS GROUP (Sesión 3)', 625, [
        [0, 137, fotoFg3Pregunta, 'Pregunta proyectada: ¿Qué es lo primero que se les viene a la mente cuando escuchan la palabra Tabot?'],
        [147, 230, fotoFg3Sala, 'Participantes durante la sesión 3 del focus group en sala'],
        [387, 228, fotoFg3Ejercicio, 'Participante presentando su ejercicio de personalidad del asistente durante el focus group'],
      ])}
      ${col(821, 228, 'FOCUS GROUP (Sesión 2)', 628, [
        [0, 304, fotoFg2Mesa, 'Participantes trabajando en equipo durante la sesión 2 del focus group'],
        [314, 304, fotoFg2Boceto, 'Participante bocetando propuestas en cuaderno mientras revisa Tabot en su teléfono'],
      ])}
      ${col(1074, 273, 'Sesiones de validación', 519, [
        [0, 354, fotoValPostits, 'Paneles con post-its y arquitectura de información organizada en tres puertas de atención'],
        [364, 145, fotoValLlamada, 'Videollamada de sesión de validación remota con participantes'],
      ])}
    </div>`;
}

// --- RESULTADOS - PROYECTO 1 (Figma 136:173) ----------------------------------
function resultados() {
  return `
    <div class="art" aria-hidden="true">
      ${olaAtras()}
      <!-- «image 32» del Figma (495, 580, 311×200) es el barco de papel vacío. -->
      ${deco({ x: 495, y: 580, w: 311, src: barcoSolo, cls: 'float float--boat', anim: 'fade', style: '--fd:4.6s' })}
      <!-- ARREBATO (Figma 224:131): la niña, parada en el barco, tiene la estrella
           enganchada con la caña (SALIDA). La estrella se la lleva volando. -->
      <!-- Un poco más pequeña (antes 490): los pies siguen en el mismo punto del barco. -->
      <div class="deco arrebato" style="${pos(724, 261, 420)}">
        <img src="${salida}" alt="" width="420" height="346" />
      </div>
      ${olaDelante()}
    </div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}

      <article class="fx block-text" style="${pos(536, 126, 484)}" data-anim>
        <h2 class="tx-h2 block-text__title">Resultado:</h2>
        <p class="tx-body tx-justify">
          Entregamos al Banco Agrícola la documentación completa del proceso y una propuesta lista para seguir
          desarrollándose: prototipo funcional de alta fidelidad, árbol de decisiones, flujo de recorrido, rutas
          conversacionales y manual de narrativa.
        </p>
        <p class="tx-body tx-justify block-text__quote">
          “Humanizar el canal no significa hacerlo parecer persona. Significa diseñarlo para entender mejor a las personas.”
        </p>
      </article>

      <figure class="fx device" style="${pos(166, 93, 293)}" data-anim="up">
        ${photo({ x: 0, y: 0, w: 293, h: 600, src: fotoPrototipo, anim: 'none', alt: 'Prototipo final de Tabot en un celular: mensaje de bienvenida del asistente virtual del Banco Agrícola con las opciones «Sí, tengo cuenta» y «No tengo cuenta, solo quiero explorar».' })}
        <figcaption class="device__caption tx-body">Prototipo final funcional</figcaption>
      </figure>

      ${photo({ x: 364, y: 395, w: 220, h: 220, src: fotoQr, anim: 'zoom', cls: 'fx-qr', alt: 'Código QR para abrir el prototipo de Tabot.' })}

      <!-- Estrellas en las esquinas del QR (arriba a la derecha y abajo a la izquierda),
           delante del celular y del QR como en el Figma. -->
      ${deco({ x: 517, y: 350, w: 107, src: estrella, cls: 'float float--glow qr-star', anim: 'zoom', style: '--fd:3.8s' })}
      ${deco({ x: 291, y: 562, w: 107, src: estrella, cls: 'float float--glow qr-star', anim: 'zoom', style: '--fd:4.4s;--fdl:-1.5s' })}

    </div>`;
}

// --- SEGUNDOS RESULTADOS - PROYECTO 1 (Figma 148:434) -------------------------
function segundosResultados() {
  const etiqueta = (x, y, text) => `
    <p class="fx tag" style="${pos(x, y, 322)}" data-anim="zoom">
      <img class="tag__icon" src="${starBottle}" alt="" width="97" height="97" />
      <span class="tag__text">${text}</span>
    </p>`;

  return `
    <div class="art" aria-hidden="true">${olaAtras()}${olaDelante()}</div>
    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">TABOT: prototipo, menú de selección y modo emergencia</h2>
      <!-- Orden pensado para móvil (etiqueta junto a su imagen); en pantallas anchas
           cada pieza va en su posición del Figma. -->
      ${etiqueta(79, 230, 'Menú de selección')}
      ${photo({ x: 86, y: 330, w: 366, h: 460, src: fotoMenuSeleccion, anim: 'up', alt: 'Menú principal del nuevo Tabot: Gestionar mi cuenta, Necesito resolver algo, Conocer productos, Hablar con un asesor, Ver palabras clave y Salir.' })}
      <!-- PROT (Figma 159:59): CHAT 1 (conversación) con el marco CEL encima, en una sola imagen. -->
      ${photo({ x: 525, y: 115, w: 349, h: 595, src: fotoChat, anim: 'up', alt: 'Conversación con Tabot en un celular: bienvenida, elección «Quiero gestionar mi cuenta» y verificación con los últimos 4 dígitos del DUI.' })}
      ${etiqueta(954, 660, 'Modo emergencia')}
      ${photo({ x: 987, y: 158, w: 279, h: 509, src: fotoModoEmergencia, anim: 'up', alt: 'Modo emergencia de Tabot: protección prioritaria, conexión con un asesor (caso BA-19201) y bloqueo de tarjeta.' })}
    </div>`;
}

// Mismas olas que «Inicio» (oleaje 1/2/3 con fundido) para que no haya salto.
const olaImgs = (srcs) =>
  srcs.map((src, i) => `<img class="wave__v wave-fade__v wave-fade__v--${i + 1}" src="${src}" alt="" width="1413" height="257" decoding="async" />`).join('');

/** Capa persistente: elevación (botella → estrella) y la estrella compartida. */
export function capitulo1Props() {
  return `
    <div class="props props--c1" aria-hidden="true">
      <div class="props__frame">
        <div class="elev">
          <div class="elev__waves">
            <div class="elev__wave elev__wave--back wave-fade">${olaImgs(OLAS_INICIO.back)}</div>
            <!-- Una sola botella que viaja (x e y por separado = trayectoria curva);
                 dentro, las 3 versiones están alineadas y solo se funden entre sí. -->
            <div class="elev__px"><div class="elev__py"><div class="elev__bottle">
              <img class="elev__b elev__b--mar" src="${starBottle}" alt="" />
              <img class="elev__b elev__b--glow" src="${botellaEstrella}" alt="" />
              <img class="elev__b elev__b--white" src="${botellaBlanca}" alt="" />
            </div></div></div>
            <div class="elev__wave elev__wave--front wave-fade wave-fade--front">${olaImgs(OLAS_INICIO.front)}</div>
          </div>
          <img class="elev__img elev__img--plain" src="${botella}" alt="" />
        </div>
        <img class="props__star" src="${estrella}" alt="" />
      </div>
    </div>`;
}

/** slug de la escena (sale del nombre del frame) → plantilla. */
export const CAPITULO_1 = {
  'inicio-proyecto-1': inicio,
  'texto-proyecto-1': texto,
  'proceso-proyecto-1': proceso,
  'fotografias-proyecto-1': fotografias,
  'resultados-proyecto-1': resultados,
  'segundos-resultados-proyecto-1': segundosResultados,
};
