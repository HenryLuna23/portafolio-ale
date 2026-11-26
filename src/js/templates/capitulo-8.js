// =============================================================================
// CAPÍTULO 8 — Rediseño de Moodle
// Figma: sección «PROYECTO 8» (docs/figma-estructura.xml). Textos y posiciones
// copiados de cada frame (px del frame de 1400 × 790).
//
// Este capítulo no sale en el video del prototipo. Se toma el estilo y el movimiento
// de los capítulos que se le parecen (video del 24/11: Wendy's 1:50–2:41, ITD 2:40–3:06):
//   · Fondo azul oscuro: degradado «inicio» en Inicio, «texto» en Texto y «proceso»
//     en el resto (medido en el video: Inicio 5/6, Texto 5/6, Proceso/Resultados 6).
//   · Mar (las dos instancias de OLEAJE, y 637 y 738): cambia de forma cada 0.4 s
//     (ciclo de 1.2 s), igual que en esos capítulos (Wendy's, 1:51–1:55).
//   · Entre escenas: fundido cruzado (Dissolve de Figma, ~300 ms), sin desplazamientos.
//   · Nada más se mueve en los capítulos de referencia.
// Estilos en scenes/_capitulo-8.scss (lo común en _arena.scss y _html-frame.scss).
// =============================================================================
import { pos, photo, fadeWave, breadcrumb } from './helpers.js';

import numero8 from '../../assets/images/capitulo-8/8.webp';
import laptop from '../../assets/images/capitulo-8/removebg-result.webp';
import qrMoodle from '../../assets/images/capitulo-8/adobe-express-qr-code-1.webp';
import figmaFlujo from '../../assets/images/capitulo-8/image-55.webp';
import pForo from '../../assets/images/capitulo-8/foro.webp';
import pFichas from '../../assets/images/capitulo-8/fichas.webp';
import pEntregas from '../../assets/images/capitulo-8/entregas.webp';
import pProyectos from '../../assets/images/capitulo-8/proyectos.webp';
import pForoPost from '../../assets/images/capitulo-8/foro-dentro-de-un-post.webp';
import pCalificado from '../../assets/images/capitulo-8/calificado-comentarios.webp';
// Mar: las mismas 3 variantes de OLEAJE del capítulo 1. (Los OLEAJE*.webp de
// capitulo-8/ son las dos instancias recortadas al frame: las de 262 px de alto
// [306 en el PNG @2x = 153 px] son la trasera, y = 637; las de 89 px [104 @2x = 52 px]
// son la delantera, y = 738. Se usan solo como referencia.)
import oleaje1 from '../../assets/images/capitulo-1/oleaje-1.webp';
import oleaje2 from '../../assets/images/capitulo-1/oleaje-2.webp';
import oleaje3 from '../../assets/images/capitulo-1/oleaje-3.webp';

// En el Figma «Evidencia» y «Resultados extra» dicen «ITD Bootcamp: Identidad de marca
// y estrategia» (copiado del capítulo 6): aquí va el de Moodle en todas las escenas.
const MIGA = '8. Rediseño de Moodle';

/** Las dos instancias de OLEAJE: (atrás, delante) = (1, 3) → (3, 2) → (2, 1), ciclo 1.2 s. */
const olas = () => `
  ${fadeWave('back', [oleaje1, oleaje3, oleaje2], 637)}
  ${fadeWave('front', [oleaje3, oleaje2, oleaje1], 738)}`;

/** Capa de arte de las escenas que solo tienen el mar. */
const mar = () => `<div class="art" aria-hidden="true">${olas()}</div>`;

/** Integrante del equipo (nombre + correo). */
const persona = (nombre, correo, cls = '') => `
  <p class="${cls}">${nombre}<br /><a href="mailto:${correo}">${correo}</a></p>`;

const divisor = '<span class="team__divider" aria-hidden="true"></span>';

// --- INICIO - PROYECTO 8 (Figma 309:321) --------------------------------------
function inicio() {
  return `
    <div class="art" aria-hidden="true">
      <!-- «8» (texto Ragick de 338 × 574 en 113, 108): imagen exportada; el glifo
           queda en 127, 138 (mismo encaje que el «5» de Wendy's en el video). -->
      <div class="deco inicio-num-img" style="${pos(127, 138, 306)}" data-anim="fade">
        <img src="${numero8}" alt="" width="306" height="407" />
      </div>
      ${olas()}
    </div>

    <div class="frame frame--html">
      <p class="only-flow tx-eyebrow" data-anim="fade">Capítulo 8</p>
      <p class="fx tx-body c8-cliente" style="${pos(462, 108, 492)}" data-anim>
        <strong>Cliente:</strong> Moodle<br />Cátedra de UX &amp; Interaction Design, Escuela Mónica Herrera, 2025
      </p>
      <h2 class="fx tx-display titulo-2l c8-titulo" style="${pos(462, 186, 760)}" data-anim>
        Rediseño de<br />Moodle
      </h2>

      <p class="fx tx-body font-bold c8-grupal" style="${pos(462, 404, 249)}" data-anim>Proyecto Grupal:</p>
      <!-- Frame 1 (462, 442) y Frame 2 (462, 514): nombre | nombre, con divisores de 1 px. -->
      <div class="fx tx-body team c8-team" style="${pos(462, 442, 461)}" data-anim>
        ${persona('Alejandra Martínez', 'alemar0605@gmail.com', 'c8-team__a')}
        ${divisor}
        ${persona('Marcela Cerritos', 'marcecerritos22@gmail.com', 'c8-team__b')}
        <!-- El Figma tiene un divisor más al final de esta fila (Rectangle 2, x 460). -->
        <span class="team__divider c8-team__fin" aria-hidden="true"></span>
      </div>
      <div class="fx tx-body team c8-team" style="${pos(462, 514, 450)}" data-anim>
        ${persona('Andy Núñez', 'andyjavierpj@gmail.com', 'c8-team__a')}
        ${divisor}
        ${persona('Daniela Del Cid', 'ddelcid.zelaya@gmail.com', 'c8-team__b')}
      </div>
    </div>`;
}

// --- TEXTO - PROYECTO 8 (Figma 309:337) ---------------------------------------
function texto() {
  return `
    ${mar()}

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">Rediseño de Moodle: contexto, reto y metodología</h2>

      <article class="fx block-text" style="${pos(138, 133, 454)}" data-anim>
        <h3 class="tx-h2 block-text__title">Contexto</h3>
        <p class="tx-body tx-justify">
          En dos semanas, un equipo de cuatro reimaginó Moodle para estudiantes universitarios salvadoreños: una
          plataforma más intuitiva, amigable y motivadora, con un prototipo de alta fidelidad.
        </p>
      </article>

      <article class="fx block-text" style="${pos(138, 346, 458)}" data-anim>
        <h3 class="tx-h2 block-text__title">El reto</h3>
        <p class="tx-body tx-justify">
          La experiencia actual de Moodle es visualmente fría, poco intuitiva y desmotivadora. Eso genera
          frustración, pérdida de tiempo y poca interacción en los foros.
        </p>
      </article>

      <article class="fx block-text" style="${pos(140, 543, 456)}" data-anim>
        <h3 class="tx-h2 block-text__title">Metodología</h3>
        <p class="tx-body tx-justify">
          Human Centered Design: brief del reto, benchmark (Coursera, Notion para clases, Google Classroom y edX),
          perfiles de usuario, mapa de navegación, wireframes, moodboard y un sistema de diseño básico.
        </p>
      </article>

      <blockquote class="fx c8-cita" style="${pos(782, 312, 507)}" data-anim>
        <p>
          <span class="c8-cita__intro">“Los estudiantes no están desmotivados.</span>
          <span class="c8-cita__fuerte">Están desconectados de experiencias que no los entienden.”</span>
        </p>
      </blockquote>
    </div>`;
}

// --- PROCESO - PROYECTO 8 (Figma 336:199) -------------------------------------
function proceso() {
  return `
    ${mar()}

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}

      <section class="fx block-text" style="${pos(87, 97, 484)}" data-anim>
        <h2 class="tx-h2 block-text__title">User Centered Design</h2>
        <ol class="ucd-fx c8-ucd" aria-label="Etapas del diseño centrado en el usuario">
          <li>Entender el contexto de uso.</li>
          <li>Definir requerimientos del usuario</li>
          <li>Diseñar soluciones.</li>
          <li>Medir de acuerdo a los requerimientos</li>
        </ol>
        <ol class="steps tx-body tx-justify c8-lista">
          <li><strong>Investigar.</strong> Definimos el brief, los puntos de dolor de Moodle y qué hacían mejor otras plataformas.</li>
          <li><strong>Diseñar.</strong> Trazamos el flujo de navegación, los wireframes, el moodboard y el sistema de diseño.</li>
          <li><strong>Prototipar.</strong> Construimos un prototipo de alta fidelidad, pensado para móvil y escritorio.</li>
        </ol>
      </section>

      <section class="fx block-text" style="${pos(828, 523, 489)}" data-anim>
        <h2 class="tx-h2 block-text__title">Pilares de la solución</h2>
        <ul class="bullets tx-body tx-justify c8-lista">
          <li><strong>Claridad visual:</strong> menú lateral simple y constante, sin ruido visual.</li>
          <li><strong>Participación real:</strong> foros que se sienten como chats.</li>
          <li><strong>Motivación visual:</strong> barra de avance por curso, fichas claras de entrega y una paleta moderna con íconos amigables.</li>
        </ul>
      </section>
    </div>`;
}

// --- RESULTADOS - PROYECTO 8 (Figma 339:229) ----------------------------------
function resultados() {
  return `
    ${mar()}

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}

      <article class="fx block-text" style="${pos(780, 177, 484)}" data-anim>
        <h2 class="tx-h2 block-text__title">Resultado:</h2>
        <p class="tx-body tx-justify">
          Un prototipo de alta fidelidad, con sistema de diseño y caso de estudio. El feedback que recibimos sobre
          Moodle coincidió con lo que atacamos: demasiadas opciones confusas, navegación lenta, foros fríos y la
          información clave, como entregas o progreso, escondida.
        </p>
        <p class="tx-body tx-justify block-text__quote">No rediseñamos una plataforma. Rediseñamos las ganas de aprender.</p>
      </article>

      ${photo({ x: 40, y: 164, w: 775, h: 461, src: laptop, anim: 'fade', alt: 'Rediseño de Moodle en una laptop: inicio con novedades, recordatorios, proyectos en curso, estado de las tareas y perfil con la lista de catedráticos.' })}
      ${photo({ x: 1044, y: 417, w: 220, h: 220, src: qrMoodle, anim: 'fade', cls: 'fx-qr', alt: 'Código QR para abrir el prototipo del rediseño de Moodle.' })}
    </div>`;
}

// --- EVIDENCIA - PROYECTO 8 (Figma 357:204) -----------------------------------
function evidencia() {
  return `
    ${mar()}

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">Rediseño de Moodle: el prototipo en Figma</h2>
      ${photo({ x: 0, y: 84, w: 1400, h: 706, src: figmaFlujo, anim: 'fade', cls: 'c8-evidencia', alt: 'Archivo de Figma «UX/UI» con el flujo del prototipo: pantallas de inicio, tareas, proyectos, filtros, foros, fichas, entregas y calificaciones conectadas entre sí.' })}
    </div>`;
}

// --- RESULTADOS EXTRA - PROYECTO 8 (Figma 359:1080) ---------------------------
function resultadosExtra() {
  // «proyectos» se exportó con su sombra/desborde: 427.5 × 278.5, y el frame
  // (94, 407.3) queda en (22, 8) dentro de la imagen.
  const pantallas = [
    [94, 134, 394, 261.5, pForo, 'Foro: bienvenida a los foros, temas por materia, buscador y publicaciones del profesor con sus comentarios.'],
    [503, 134, 393.5, 261, pFichas, 'Fichas: la materia Gestión de Proyectos con su barra de avance, tareas pendientes y tareas entregadas.'],
    [911, 133, 395, 262, pEntregas, 'Entregas: tarea «Presupuesto Maqueta» con el tiempo restante, el estado sin entregar y el botón para subir archivos.'],
    [72, 399.3, 427.5, 278.5, pProyectos, 'Proyectos: recordatorios, filtro por prioridad y la tarjeta del proyecto en curso con su barra de avance.'],
    [503, 402.3, 394, 261.5, pForoPost, 'Foro, dentro de un post: el mensaje del profesor abierto con las respuestas de los compañeros, como un chat.'],
    [911, 406, 395, 262.5, pCalificado, 'Calificado con comentarios: la tarea entregada con su estado «Calificado» y el comentario del profesor.'],
  ];

  return `
    ${mar()}

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">Rediseño de Moodle: pantallas del prototipo</h2>
      <figure class="fx gallery-col c8-galeria" style="${pos(0, 0, 1400)}" data-anim="fade">
        ${pantallas.map(([x, y, w, h, src, alt]) => photo({ x, y, w, h, src, alt, anim: 'none' })).join('')}
      </figure>
    </div>`;
}

/** slug de la escena (sale del nombre del frame) → plantilla. */
export const CAPITULO_8 = {
  'inicio-proyecto-8': inicio,
  'texto-proyecto-8': texto,
  'proceso-proyecto-8': proceso,
  'resultados-proyecto-8': resultados,
  'evidencia-proyecto-8': evidencia,
  'resultados-extra-proyecto-8': resultadosExtra,
};
