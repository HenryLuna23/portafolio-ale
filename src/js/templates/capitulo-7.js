// =============================================================================
// CAPÍTULO 7 — Clínica Parroquial Cristo Redentor
// Figma: sección «PROYECTO 7» (docs/figma-estructura.xml). Posiciones y textos del XML;
// listas, negritas y cortes de línea vistos en los PNG exportados por Alejandra.
//
// Este capítulo no aparece en el video del prototipo. Movimiento copiado de los
// capítulos que se le parecen (MIRA 1:18–1:51 y Wendy's 1:50–2:41 del video del 24/11):
//   · Entre escenas: fundido cruzado (Dissolve, ~300 ms), sin desplazamientos.
//   · Mar (dos instancias de OLEAJE, y 637 / 738): ciclo de 1.2 s en todas las escenas.
//   · Entregables 1 → 2 → 3 → 3B → 4: el bloque numerado («Frame 5» en las cinco
//     escenas) viaja de su sitio en una escena a su sitio en la siguiente (Smart Animate),
//     como el «Frame 5» de los entregables de Wendy's (video 2:34.4–2:34.9).
//   · Lo demás está quieto.
// Estilos en scenes/_capitulo-7.scss (fundido y piezas comunes en _arena.scss).
// =============================================================================
import { pos, photo, fadeWave, breadcrumb } from './helpers.js';

import numero7 from '../../assets/images/capitulo-7/7.webp';
import ref from '../../assets/images/capitulo-7/ref.webp';
import tablero from '../../assets/images/capitulo-7/tablero-de-roles-1.webp';
import qr from '../../assets/images/capitulo-7/image-54.webp';
import senaletica from '../../assets/images/capitulo-7/imagen.webp';
import pizarra from '../../assets/images/capitulo-7/image-51.webp';
import tarjetaColor from '../../assets/images/capitulo-7/image-52.webp';
import tarjetaGris from '../../assets/images/capitulo-7/image-53.webp';
import guiaInterior from '../../assets/images/capitulo-7/removebg-result.webp';
import guiaPortada from '../../assets/images/capitulo-7/removebg-result-1.webp';
// Mar: las 3 variantes de OLEAJE del capítulo 1. Los OLEAJE exportados en capitulo-7/
// son las mismas instancias recortadas por el frame (oleaje*.webp de 262 px de alto =
// la trasera, y 637, que muestra 153 px; los de 89 px = la delantera, y 738, 52 px).
import oleaje1 from '../../assets/images/capitulo-1/oleaje-1.webp';
import oleaje2 from '../../assets/images/capitulo-1/oleaje-2.webp';
import oleaje3 from '../../assets/images/capitulo-1/oleaje-3.webp';

// En el XML el breadcrumb no trae el número; en el video los capítulos vecinos sí lo
// muestran («5. Wendy’s - Premium Brands»).
const MIGA = '7. Clínica Parroquial Cristo Redentor';

/** Mar de todas las escenas: (atrás, delante) = (oleaje 1, 3) → (3, 2) → (2, 1). */
const mar = () => `
  ${fadeWave('back', [oleaje1, oleaje3, oleaje2], 637)}
  ${fadeWave('front', [oleaje3, oleaje2, oleaje1], 738)}`;

/** Paso numerado de los entregables («Frame 5» en el Figma: 01 · título · texto). */
const paso = ({ x, y, w, n, titulo, texto, cls = '' }) => `
  <article class="fx paso c7-paso ${cls}" style="${pos(x, y, w)}" data-anim>
    <p class="tx-num" aria-hidden="true">${n}</p>
    <h3 class="tx-h3"><span class="sr-only">${n}. </span>${titulo}</h3>
    <p class="tx-body">${texto}</p>
  </article>`;

// --- INICIO - PROYECTO 7 (Figma 309:199) --------------------------------------
function inicio() {
  // Equipo (Frame 1 y Frame 2): dos filas de 56 px separadas 16 px; columnas en
  // x 0 / 211 / 460 con una línea de 1 px antes de la 2.ª y 3.ª. Gabriela ocupa
  // las dos primeras columnas (su correo es largo).
  const persona = (nombre, correo, cls = '') => `
    <li class="${cls}">${nombre}<br /><a href="mailto:${correo}">${correo}</a></li>`;

  return `
    <div class="art" aria-hidden="true">
      <div class="deco inicio-num-img only-frame" style="${pos(123, 142, 274.5)}" data-anim="fade">
        <img src="${numero7}" alt="" width="275" height="392" />
      </div>
      ${mar()}
    </div>

    <div class="frame frame--html">
      <p class="only-flow tx-eyebrow" data-anim="fade">Capítulo 7</p>
      <p class="fx tx-body" style="${pos(462, 108, 337)}" data-anim>
        <strong>Cliente:</strong> Departamento de oftalmología de la Clínica Parroquial Cristo Redentor, 2024
      </p>
      <h2 class="fx tx-display c7-titulo" style="${pos(462, 186, 900)}" data-anim>
        Clínica Parroquial<br />Cristo Redentor
      </h2>
      <p class="fx tx-body font-bold" style="${pos(462, 404, 249)}" data-anim>Proyecto Grupal:</p>
      <ul class="fx tx-body c7-equipo" style="${pos(462, 432, 769)}" data-anim aria-label="Equipo del proyecto">
        ${persona('Alejandra Martínez', 'alemar0605@gmail.com')}
        ${persona('Marcela Cerritos', 'marcecerritos22@gmail.com', 'c7-equipo__sep')}
        ${persona('Valeria Saravia', 'valeria.saravia@monicaherrera.edu.sv', 'c7-equipo__sep')}
        ${persona('Gabriela Bálcaceres', 'gabriela.balcaceres@monicaherrera.edu.sv', 'c7-equipo__ancho')}
        ${persona('Karla Méndez', 'karla.mendez@monicaherrera.edu.sv', 'c7-equipo__sep')}
      </ul>
    </div>`;
}

// --- TEXTO - PROYECTO 7 (Figma 309:215) ---------------------------------------
function texto() {
  return `
    <div class="art" aria-hidden="true">
      ${mar()}
    </div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">Clínica Parroquial Cristo Redentor: contexto, reto y metodología</h2>

      <article class="fx block-text" style="${pos(138, 284, 454)}" data-anim>
        <h3 class="tx-h2 block-text__title">Contexto</h3>
        <p class="tx-body tx-justify">
          Proyecto final de Diseño de Servicios: investigamos en grupo el área de oftalmología de la Clínica Parroquial
          Cristo Redentor y encontramos un servicio bueno pero poco personal, con todo el peso sobre una sola persona.
          Entregamos piezas gráficas y metodologías internas para repartir roles, orientar a los pacientes y darles
          seguimiento.
        </p>
      </article>

      <article class="fx block-text" style="${pos(809, 196, 458)}" data-anim>
        <h3 class="tx-h2 block-text__title">El reto</h3>
        <p class="tx-body tx-justify">
          El servicio funciona, pero no se siente personal. La comunicación, las citas y los recordatorios dependen de
          una sola persona, lo que ralentiza la operación y deja sin seguimiento a los pacientes, en su mayoría adultos
          desde los 37 años y adultos mayores.
        </p>
      </article>

      <article class="fx block-text" style="${pos(811, 393, 456)}" data-anim>
        <h3 class="tx-h2 block-text__title">Metodología</h3>
        <p class="tx-body tx-justify">
          Investigación mixta con Design Thinking y diseño de servicios: desk research, entrevistas al oftalmólogo, a una
          paciente y a administración, un focus group y una visita de campo con observación. Para ordenar lo encontrado
          usamos un blueprint de servicio, una matriz de vaciado y perfiles de usuario.
        </p>
      </article>
    </div>`;
}

// --- PROCESO - PROYECTO 7 (Figma 309:228) -------------------------------------
function proceso() {
  return `
    <div class="art" aria-hidden="true">
      ${mar()}
    </div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">Clínica Parroquial Cristo Redentor: investigación</h2>

      <!-- UCD (89, 96): título, círculos de Design Thinking, «¿Qué encontramos?» y lista. -->
      <section class="fx block-text c7-ucd-bloque" style="${pos(89, 96, 565)}" data-anim>
        <h3 class="tx-h2 block-text__title">Design Thinking</h3>
        <ol class="ucd-fx c7-ucd" aria-label="Etapas de Design Thinking">
          <li>Empatizar</li>
          <li>Definir</li>
          <li>Idear</li>
          <li>Prototipar</li>
          <li>Validar</li>
        </ol>
        <h3 class="tx-h3 c7-encontramos">¿Qué encontramos?</h3>
        <ul class="tx-body tx-justify c7-lista">
          <li>La clínica se da a conocer sobre todo por el boca a boca y tiene poca presencia en internet, así que llegan pocas personas.</li>
          <li>Una sola persona hace casi todo, y esa sobrecarga ralentiza los procesos.</li>
          <li>No hay seguimiento después de la consulta, y una consulta de unos 10 minutos deja poco espacio para generar confianza entre paciente y doctor.</li>
          <li>El equipo (el oftalmoscopio falla) y las instalaciones vuelven la experiencia incómoda, y la clínica es difícil de ubicar dentro de la extensión de la parroquia.</li>
          <li>El servicio es bueno, pero no se siente personal.</li>
        </ul>
      </section>

      <!-- REF (876, 144): foto 427 × 488 (en x 3.5) y pie centrado 10 px debajo. -->
      <figure class="fx caption-fig c7-ref" style="${pos(872, 144, 442)}" data-anim>
        <span class="c7-ref__foto">
          <img src="${ref}" alt="Letrero de la Clínica Parroquial Cristo Redentor en un muro de bloques, con palmeras delante."
               width="434" height="521" loading="lazy" decoding="async" />
        </span>
        <figcaption class="tx-body">Visita de campo Clínica Parroquial Cristo Redentor</figcaption>
      </figure>
    </div>`;
}

// --- PROCESO TÉCNICO - PROYECTO 7 (Figma 309:285) ------------------------------
function procesoTecnico() {
  return `
    <div class="art" aria-hidden="true">
      ${mar()}
    </div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">Clínica Parroquial Cristo Redentor: problema y proceso</h2>

      <article class="fx block-text" style="${pos(87, 97, 497)}" data-anim>
        <h3 class="tx-h2 block-text__title">Problema principal</h3>
        <p class="tx-body tx-justify">
          Reestructurar los procesos y flujos internos: repartir roles y responsabilidades, involucrar al doctor antes y
          después de la consulta, y acompañar al paciente con material de apoyo visual.
        </p>
      </article>

      <!-- Texto 317:193: cuatro etapas con su nombre al inicio (no hay export de esta capa). -->
      <ol class="fx tx-body tx-justify c7-lista c7-lista--num" style="${pos(833, 387, 484)}" data-anim
          aria-label="Etapas del proceso">
        <li><strong>Entender el servicio.</strong> Mapeamos el recorrido del paciente y de la clínica en un blueprint, en tres momentos: preservicio, servicio y postservicio.</li>
        <li><strong>Definir el problema.</strong> Lo centramos con una guía de planteamiento: sobrecarga del personal y falta de cercanía con el paciente.</li>
        <li><strong>Idear y priorizar.</strong> Propusimos prototipos simples y los ordenamos por prioridad.</li>
        <li><strong>Proponer.</strong> Construimos un nuevo blueprint con las piezas que cambian la experiencia.</li>
      </ol>
    </div>`;
}

// --- ENTREGABLE 1 - PROYECTO 7 (Figma 324:195) --------------------------------
function entregable1() {
  return `
    <div class="art" aria-hidden="true">
      ${mar()}
    </div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <article class="fx block-text" style="${pos(105, 152, 387)}" data-anim>
        <h2 class="tx-h2 block-text__title">Resultado:</h2>
        <p class="tx-body tx-justify">
          Entregamos a la clínica piezas gráficas y metodologías internas, pensadas para una prueba piloto: reuniones
          periódicas para asignar roles, canales de contacto más cercanos y recursos visuales implementados en unas
          4 semanas.
        </p>
      </article>
      ${paso({
        x: 105, y: 497, w: 414, n: '01',
        titulo: 'Tablero de roles y responsabilidades',
        texto: 'Muestra al usuario quién hace qué, para saber a quién dirigirse al momento de buscar información.',
      })}
      ${photo({ x: 664, y: 152, w: 698, h: 477, src: tablero, cls: 'fx-radius', alt: 'Tablero «¿Te podemos ayudar con algo?» de la clínica: cinco personas con su puesto, de qué se encargan y dónde encontrarlas.' })}
      ${photo({ x: 477, y: 331, w: 198, h: 196, src: qr, anim: 'zoom', cls: 'c7-qr', alt: 'Código QR verde del tablero de roles.' })}
    </div>`;
}

// --- ENTREGABLE 2 - PROYECTO 7 (Figma 325:221) --------------------------------
function entregable2() {
  return `
    <div class="art" aria-hidden="true">
      ${mar()}
    </div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">Clínica Parroquial Cristo Redentor: entregables</h2>
      ${paso({
        x: 86, y: 111, w: 455, n: '02',
        titulo: 'Señalética para el área',
        texto: 'Orientan al paciente desde la entrada hasta el consultorio.',
      })}
      ${photo({ x: 157.2, y: 181, w: 1085.6, h: 609, src: senaletica, cls: 'c7-senaletica', alt: 'Tres postes de madera con letreros de Oftalmología: «¡Nos encontramos en la segunda planta!», «Suba las gradas, ¡ya casi llega!» y «Diríjase al pasillo, ¡ahí estamos!».' })}
    </div>`;
}

// --- ENTREGABLE 3 - PROYECTO 7 (Figma 325:257) --------------------------------
function entregable3() {
  return `
    <div class="art" aria-hidden="true">
      ${mar()}
    </div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">Clínica Parroquial Cristo Redentor: entregables</h2>
      ${paso({
        x: 82, y: 545, w: 465, n: '03',
        titulo: 'Pizarra informativa en la sala de espera',
        texto: 'Consejos de salud visual y preguntas frecuentes, actualizada cada semana con mensajes del doctor.',
      })}
      ${photo({ x: 213, y: 130, w: 973, h: 467, src: pizarra, cls: 'fx-radius', alt: 'Pizarra de la sala de espera: «¡Cuide sus ojos todos los días!», «Ver el mundo es un regalo, protege tu vista», «Sabía que…» y el juego «Encuentre las diferencias».' })}
    </div>`;
}

// --- ENTREGABLE 3 - PROYECTO 7 (Figma 326:274, segundo frame con ese nombre) ----
function entregable3b() {
  return `
    <div class="art" aria-hidden="true">
      ${mar()}
    </div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">Clínica Parroquial Cristo Redentor: entregables</h2>
      ${paso({
        x: 647, y: 275, w: 465, n: '04',
        titulo: 'Tarjeta de seguimiento',
        texto: 'Recomendaciones del doctor, tiempo estimado para volver y datos de contacto.',
      })}
      ${photo({ x: 72, y: 61, w: 451, h: 292, src: tarjetaColor, cls: 'fx-radius', alt: 'Tarjeta de seguimiento a color: logo de la clínica, recomendaciones generales con casillas, recomendaciones específicas y contacto.' })}
      ${photo({ x: 72, y: 390, w: 451, h: 292, src: tarjetaGris, cls: 'fx-radius', alt: 'La misma tarjeta de seguimiento en blanco y negro.' })}
    </div>`;
}

// --- ENTREGABLE 4 - PROYECTO 7 (Figma 334:178) --------------------------------
function entregable4() {
  return `
    <div class="art" aria-hidden="true">
      ${mar()}
    </div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">Clínica Parroquial Cristo Redentor: entregables</h2>
      ${paso({
        x: 508, y: 304, w: 384, n: '05', cls: 'c7-paso--centro',
        titulo: 'Guía para acompañantes',
        texto: 'Cómo ayudar al paciente antes, durante y después de la consulta.',
      })}
      ${photo({ x: 54, y: 54, w: 431, h: 352, src: guiaPortada, cls: 'c7-guia', alt: 'Tríptico verde «Guía de acompañantes para visitas al oftalmólogo»: qué llevar antes de la cita y un doctor ilustrado.' })}
      ${photo({ x: 923, y: 425, w: 424, h: 331, src: guiaInterior, cls: 'c7-guia', alt: 'Interior del tríptico: apoyo durante la consulta, tips después de las citas y cuidados para el paciente.' })}
    </div>`;
}

/** slug de la escena (sale del nombre del frame) → plantilla. */
export const CAPITULO_7 = {
  'inicio-proyecto-7': inicio,
  'texto-proyecto-7': texto,
  'proceso-proyecto-7': proceso,
  'proceso-tecnico-proyecto-7': procesoTecnico,
  'entregable-1-proyecto-7': entregable1,
  'entregable-2-proyecto-7': entregable2,
  'entregable-3-proyecto-7': entregable3,
  'entregable-3b-proyecto-7': entregable3b,
  'entregable-4-proyecto-7': entregable4,
};
