// =============================================================================
// CAPÍTULO 5 — Wendy's: Premium Brands (Estrategia y material gráfico para una marca real)
// Figma: sección «PROYECTO 5» de docs/figma-estructura.xml. Posiciones y textos del XML;
// cortes de línea, viñetas y colores comprobados sobre el video del prototipo (1:51–2:41).
//
// Animaciones (video del prototipo):
//   · Entre escenas: fundido cruzado (Dissolve de Figma, ~300 ms), sin desplazamientos.
//   · Mar (OLEAJE): Inicio, Texto, Proceso, Metodología, Resultados, Entregable 4 y 7;
//     cambia de forma cada 0.4 s (ciclo de 1.2 s), igual que en los demás capítulos.
//   · Entregables: el bloque de texto «Frame 5» (título + viñetas) se desplaza de su sitio
//     en la escena anterior al de la nueva (Smart Animate, ~0.4 s): E1→E2, E2→E3, E5→E6,
//     E8→E9 y E9→E10 (2:13.2, 2:18.7, 2:27.6, 2:34.5, 2:38.8).
//   · Entregable 3 y 6: la pieza recortada (tarjeta Pro Challenge / bolsa) aparece ~0.6 s
//     después del fundido (2:19.4 y 2:28.2). DUDOSO: puede ser la carga de la imagen en Figma.
//   · Las líneas de tiempo (Pre-servicio / Servicio / Post-servicio) están quietas en el video.
// Estilos en scenes/_capitulo-5.scss.
// =============================================================================
import { pos, photo, deco, fadeWave, breadcrumb, lamina } from './helpers.js';

import numero5 from '../../assets/images/capitulo-5/5.webp';
import casosCocina from '../../assets/images/capitulo-5/casos-wendy-s-1-1.webp'; // casos wendy´s (1) 1
import casosEquipo from '../../assets/images/capitulo-5/casos-wendy-s-2-1.webp'; // casos wendy´s (2) 1
import casosMostrador from '../../assets/images/capitulo-5/casos-wendy-s-1.webp'; // casos wendy´s 1
import refMatriz from '../../assets/images/capitulo-5/ref.webp'; // frame REF (image 50 + pie)
import dani1 from '../../assets/images/capitulo-5/dani-1.webp';
import andy1 from '../../assets/images/capitulo-5/andy-1.webp';
import mamaKaren from '../../assets/images/capitulo-5/mama-karen-1.webp';
import tarjetaChallenge from '../../assets/images/capitulo-5/removebg-result-1.webp';
import wendys2 from '../../assets/images/capitulo-5/wendys-2-1.webp';
import wendys1 from '../../assets/images/capitulo-5/wendys-1-1.webp';
import bolsa from '../../assets/images/capitulo-5/removebg-result.webp';
import wendys5 from '../../assets/images/capitulo-5/wendys-5-1.webp';
import wendys4 from '../../assets/images/capitulo-5/wendys-4-1.webp';
import dani2 from '../../assets/images/capitulo-5/dani-2.webp';
import wendys6 from '../../assets/images/capitulo-5/wendys-6-1.webp';
import qrEncuesta from '../../assets/images/capitulo-5/wendys-7-1.webp';
// Mar: las mismas 3 variantes de OLEAJE del capítulo 1 (los OLEAJE*.png del capítulo 5 son
// las mismas instancias recortadas por el borde del frame: 153 px la trasera y 52 px la delantera).
import oleaje1 from '../../assets/images/capitulo-1/oleaje-1.webp';
import oleaje2 from '../../assets/images/capitulo-1/oleaje-2.webp';
import oleaje3 from '../../assets/images/capitulo-1/oleaje-3.webp';

// En el Figma dice «Wendy’s - Premium Brands»; el prototipo muestra el número delante.
const MIGA = '5. Wendy’s - Premium Brands';

/** Mar con las dos instancias de OLEAJE (y 637 y 738), como el capítulo 2. */
const mar = () => `
  ${fadeWave('back', [oleaje1, oleaje3, oleaje2], 637)}
  ${fadeWave('front', [oleaje3, oleaje2, oleaje1], 738)}`;

/** Bloque «Frame 5» de los entregables: título + viñetas (se desplaza entre escenas). */
const frame5 = ({ x, y, w, titulo, items, justify = true }) => `
  <article class="fx c5-f5" style="${pos(x, y, w)}" data-anim>
    <h3 class="tx-h3 c5-f5__title">${titulo}</h3>
    <ul class="tx-body c5-vinetas ${justify ? 'tx-justify' : ''}">
      ${items.map((t) => `<li>${t}</li>`).join('')}
    </ul>
  </article>`;

/** Bloque «Resultado:» (igual en Resultados, Entregable 4 y Entregable 7). */
const resultado = () => `
  <article class="fx block-text" style="${pos(115, 133, 484)}" data-anim>
    <h2 class="tx-h2 block-text__title">Resultado:</h2>
    <p class="tx-body tx-justify">
      Un conjunto de soluciones estratégicas y el material gráfico para aplicarlas en Wendy's, enfocado en las 3
      etapas del recorrido del usuario: Pre-servicio, Servicio y Post-Servicio.
    </p>
  </article>`;

/**
 * Etapa del recorrido con su «GUIA DE ENTREGABLES»: título centrado y una línea con un
 * punto por entregable. Medidas relativas al frame «DESCRIPCIÓN» (como en el Figma).
 * @param {{ x:number, w:number, titulo:string, guia:{ w:number, l:number, lw:number }, items:{ cx:number, ty?:number, tw:number, text:string }[] }} o
 *   l / lw: inicio y largo de la línea; cx: centro del punto; tw: ancho del texto.
 */
const etapa = ({ x, w, titulo, guia, items }) => `
  <section class="fx c5-etapa" style="${pos(x, 355, w)}" data-anim>
    <h3 class="tx-h2 c5-etapa__title">${titulo}</h3>
    <ol class="c5-guia" style="--gw:${guia.w};--l:${guia.l};--lw:${guia.lw}" aria-label="Entregables de esta etapa">
      ${items
        .map(
          ({ cx, ty = 31, tw, text }) =>
            `<li class="c5-guia__item" style="--cx:${cx};--ty:${ty};--tw:${tw}"><span>${text}</span></li>`,
        )
        .join('')}
    </ol>
  </section>`;

// --- INICIO - PROYECTO 5 (Figma 244:382) --------------------------------------
function inicio() {
  const persona = (nombre, mail) =>
    `<li>${nombre}<br /><a href="mailto:${mail}">${mail}</a></li>`;

  return `
    <div class="art" aria-hidden="true">
      <!-- «5» medido en el video: 306 × 401 px desde (124, 141). -->
      <div class="deco inicio-num-img" style="${pos(124, 141, 306)}" data-anim="fade">
        <img src="${numero5}" alt="" width="306" height="401" />
      </div>
      ${mar()}
    </div>

    <div class="frame frame--html">
      <p class="only-flow tx-eyebrow" data-anim="fade">Capítulo 5</p>
      <p class="fx tx-body" style="${pos(462, 110, 200)}" data-anim>
        <strong>Cliente:</strong> Premium Brands<br />El Salvador, 2026
      </p>
      <h2 class="fx" style="${pos(462, 186, 795)}" data-anim>
        <span class="tx-display block">Wendy’s:</span>
        <span class="tx-h2 block c5-inicio-sub">Premium Brands - Estrategia y material<br class="c5-br" /> gráfico para una marca real</span>
      </h2>
      <p class="fx tx-body font-bold" style="${pos(462, 444, 249)}" data-anim>Proyecto Grupal:</p>
      <ul class="fx tx-body c5-team" style="${pos(462, 472, 696)}" data-anim aria-label="Equipo">
        ${persona('Alejandra Martínez', 'alemar0605@gmail.com')}
        ${persona('Marcela Cerritos', 'marcecerritos22@gmail.com')}
        ${persona('Karen Cárcamo', 'kelenacarcamo@gmail.com')}
      </ul>
      <ul class="fx tx-body c5-team" style="${pos(462, 544, 450)}" data-anim aria-label="Equipo (continuación)">
        ${persona('Andy Núñez', 'andyjavierpj@gmail.com')}
        ${persona('Daniela Del Cid', 'ddelcid.zelaya@gmail.com')}
      </ul>
    </div>`;
}

// --- TEXTO - PROYECTO 5 (Figma 244:398) ---------------------------------------
function texto() {
  return `
    <div class="art" aria-hidden="true">${mar()}</div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">Wendy’s: contexto, reto y metodología</h2>

      <article class="fx block-text" style="${pos(138, 149, 488)}" data-anim>
        <h3 class="tx-h2 block-text__title">Contexto</h3>
        <p class="tx-body tx-justify">
          Cada grupo recibió una de las marcas con las que trabaja Premium Brands; a nosotros nos asignaron Wendy's.
          Investigamos con Design Thinking para entregar soluciones estratégicas y el material gráfico para aplicarlas.
        </p>
      </article>

      <article class="fx block-text" style="${pos(138, 346, 488)}" data-anim>
        <h3 class="tx-h2 block-text__title">El reto</h3>
        <p class="tx-body tx-justify">
          Wendy’s El Salvador enfrentaba una brecha entre la promesa de marca y la experiencia real en sus puntos de
          servicio. La falta de estándares claros en operación, comunicación y atención al cliente generó una percepción
          de desconexión y abandono al usuario, e inconsistencias en calidad, afectando la lealtad y fidelización del
          consumidor.
        </p>
      </article>

      <article class="fx block-text" style="${pos(861, 149, 417)}" data-anim>
        <h3 class="tx-h2 block-text__title">Metodología</h3>
        <p class="tx-body tx-justify">
          Design Thinking como método, análisis crítico para leer lo que la investigación mostraba y pensamiento
          estratégico para convertirlo en decisiones.
        </p>
      </article>
    </div>`;
}

// --- PROCESO - PROYECTO 5 (Figma 247:114) -------------------------------------
function proceso() {
  return `
    <div class="art" aria-hidden="true">${mar()}</div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">Wendy’s: proceso</h2>

      <section class="fx block-text" style="${pos(97, 209, 565)}" data-anim>
        <h3 class="tx-h2 block-text__title">Design Thinking</h3>
        <ol class="ucd-fx c5-ucd" aria-label="Etapas de Design Thinking">
          <li>Empatizar</li>
          <li>Definir</li>
          <li>Idear</li>
          <li>Prototipar</li>
          <li>Validar</li>
        </ol>
        <ol class="tx-body tx-justify c5-lista c5-lista--dt">
          <li>Investigar la marca y su contexto.</li>
          <li>Analizar de forma crítica lo encontrado y definir la oportunidad.</li>
          <li>Plantear soluciones estratégicas.</li>
          <li>Producir el material gráfico para llevarlas a la práctica.</li>
        </ol>
      </section>

      <article class="fx block-text" style="${pos(809, 206, 488)}" data-anim>
        <h3 class="tx-h2 block-text__title">¿Qué encontramos?</h3>
        <ol class="tx-body tx-justify c5-lista">
          <li>Existe poca o nula conexión con el cliente, debido a que no ofrece seguimiento o factores que lo
            incentiven, durante ni después del servicio.</li>
          <li>Existe disconformidad en el usuario e indiferencia ante la marca, esto es ocasionado por la inconsistencia
            entre las diferentes sucursales, tanto en el servicio, como en el producto.</li>
          <li>El personal muestra un descontento o falta de energía a lo largo del día, lo cual impacta directamente en
            la calidad del trato hacia los clientes. Esta actitud puede generar una experiencia negativa en los usuarios,
            afectando la percepción del servicio y la relación con la marca.</li>
        </ol>
      </article>
    </div>`;
}

// --- METODOLOGÍA - PROYECTO 5 (Figma 244:429) ---------------------------------
function metodologia() {
  return `
    <div class="art" aria-hidden="true">${mar()}</div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">Wendy’s: investigación</h2>

      <figure class="fx gallery-col c5-visitas" style="${pos(104, 134, 611)}" data-anim="up">
        ${photo({ x: 0, y: 0, w: 227, h: 304, src: casosCocina, anim: 'none', cls: 'fx-radius-lg', alt: 'Interior de Wendy’s La Joya: mesas, lámparas colgantes y el mostrador con los menús al fondo.' })}
        ${photo({ x: 10, y: 319, w: 208, h: 150, src: casosEquipo, anim: 'none', cls: 'fx-radius-lg', alt: 'Selfie del equipo durante la visita de campo a Wendy’s La Joya.' })}
        ${photo({ x: 258, y: 0, w: 353, h: 469, src: casosMostrador, anim: 'none', cls: 'fx-radius-lg', alt: 'Mostrador de Wendy’s La Joya con los menús iluminados y la promoción «Limonízate».' })}
        <figcaption class="gallery-col__caption tx-body c5-caption" style="--cy:486">Visitas de campo - Wendy’s La Joya</figcaption>
      </figure>

      <figure class="fx caption-fig c5-ref" style="${pos(764, 139, 554)}" data-anim="up">
        <div class="c5-ref__img fx-radius-lg">
          <img src="${refMatriz}" alt="Matriz de vaciado de la investigación: experiencia general, ubicación, servicio, conexión emocional y post-servicio cruzados con fuentes secundarias, visitas de campo, encuesta y clientes." width="554" height="512" loading="lazy" decoding="async" />
        </div>
        <figcaption class="tx-body c5-caption">Matriz de vaciado de la investigación</figcaption>
      </figure>
    </div>`;
}

// --- RESULTADOS - PROYECTO 5 (Figma 244:444) ----------------------------------
function resultados() {
  return `
    <div class="art" aria-hidden="true">${mar()}</div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      ${resultado()}
      ${etapa({
        x: 305, w: 790, titulo: 'Pre-Servicio:',
        guia: { w: 771, l: 85, lw: 627 },
        items: [
          { cx: 84, tw: 170, text: 'Kit motivacional para gerentes' },
          { cx: 395, tw: 148, text: 'Tabla de Roles' },
          { cx: 710, tw: 121, text: 'Servicio Pro Challenge' },
        ],
      })}
    </div>`;
}

// --- ENTREGABLE 1 - PROYECTO 5 (Figma 244:453) --------------------------------
function entregable1() {
  return `
    <div class="art" aria-hidden="true">
      ${deco({ x: 0, y: 0, w: 1400, src: dani1, anim: 'fade' })}
    </div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">Pre-servicio: kit motivacional</h2>
      <p class="sr-only">Ilustración: dos manos sostienen una carta del kit, «La felicidad está en tus manos», con frase, reto, speech y acción grupal.</p>
      ${frame5({
        x: 51, y: 559, w: 353, titulo: 'Kit motivacional para agentes',
        items: [
          'Un kit con 90 cartas para motivar al equipo en menos de 5 minutos al inicio del turno.',
          'Contiene frases inspiradoras, retos y dinámicas grupales.',
          'Se usa diariamente y se reutiliza cada trimestre.',
        ],
      })}
    </div>`;
}

// --- ENTREGABLE 2 - PROYECTO 5 (Figma 249:216) --------------------------------
function entregable2() {
  return `
    <div class="art" aria-hidden="true"></div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">Pre-servicio: tabla de roles</h2>
      ${photo({ x: 208, y: 106, w: 1018, h: 571, src: andy1, alt: 'Tabla de roles de Wendy’s: horarios del día, tareas de cada turno y los nombres del equipo asignados de lunes a domingo.' })}
      <article class="fx c5-f5" style="${pos(44, 701, 353)}" data-anim>
        <h3 class="tx-h3 c5-f5__title">Tabla de roles</h3>
        <p class="tx-body">Con el objetivo de mejorar la calidad laboral.</p>
      </article>
    </div>`;
}

// --- ENTREGABLE 3 - PROYECTO 5 (Figma 249:223) --------------------------------
function entregable3() {
  return `
    <div class="art" aria-hidden="true"></div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">Pre-servicio: Wendy’s Pro Challenge</h2>
      ${photo({ x: 415, y: 128, w: 947, h: 533, src: mamaKaren, alt: 'Tablero «Servicio Pro Challenge» sobre fondo rojo: niveles por colaborador, insignias de papas, hamburguesa y Wendy, y tarjetas de retos por nivel.' })}
      ${photo({ x: 67, y: 65, w: 395, h: 498, src: tarjetaChallenge, /* video 2:20: 49 px más arriba que el XML */ alt: 'Hoja «Servicio Pro Challenge» con los niveles Bienvenida WOW, Escucho, respondo, resuelvo y Cierre perfecto, y los premios.' })}
      <article class="fx c5-f5" style="${pos(59, 545, 326)}" data-anim>
        <h3 class="tx-h3 c5-f5__title">Wendy’s Pro Challenge</h3>
        <p class="tx-body tx-justify">
          Con el fin de motivar a los colaboradores a aprender y aplicar lo aprendido usando niveles, insignias y
          premios, promoviendo el trabajo en equipo y una actitud positiva.
        </p>
      </article>
    </div>`;
}

// --- ENTREGABLE 4 - PROYECTO 5 (Figma 287:118): etapa Servicio ------------------
function entregable4() {
  return `
    <div class="art" aria-hidden="true">${mar()}</div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      ${resultado()}
      ${etapa({
        x: 305, w: 790, titulo: 'Servicio:',
        guia: { w: 771, l: 85, lw: 627 },
        items: [
          { cx: 84, tw: 164, text: 'Personalización' },
          { cx: 710, tw: 186, text: 'Apoyo al personal' },
        ],
      })}
    </div>`;
}

// --- ENTREGABLE 5 - PROYECTO 5 (Figma 287:138) --------------------------------
function entregable5() {
  return `
    <div class="art" aria-hidden="true">
      ${deco({ x: 0, y: 0, w: 1400, src: wendys2, anim: 'fade' })}
      <!-- Rectangle 64: velo oscuro (#141115 al 54 %) sobre la ilustración. -->
      <div class="deco c5-velo" style="${pos(1, 0, 1399, 790)}" data-anim="fade"></div>
    </div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">Servicio: guía visual para el personal</h2>
      ${photo({ x: 528, y: 56, w: 346, h: 734, src: wendys1, alt: 'Guía «Dar el abrazo, parte de ti, al cliente»: tips para comenzar, durante la entrega y de seguimiento.' })}
      ${frame5({
        x: 77, y: 528, w: 353, titulo: 'Guía visual para el personal', justify: false,
        items: [
          'Una guía para colocar, preferiblemente en la cocina, que esté al alcance de todos los colaboradores, explicando cómo brindar el servicio correcto',
          'Estandarizando de esta forma la experiencia del cliente y dando lineamientos clave al personal.',
        ],
      })}
    </div>`;
}

// --- ENTREGABLE 6 - PROYECTO 5 (Figma 288:146) --------------------------------
function entregable6() {
  return `
    <div class="art" aria-hidden="true"></div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">Servicio: personalización</h2>
      <!-- RemoveBG result: 1089 × 726 en el Figma; el frame lo recorta a 719 de alto. -->
      ${photo({ x: 273, y: 71, w: 1089, h: 719, src: bolsa, cls: 'c5-bolsa', alt: 'Bolsa de papel de Wendy’s cerrada con stickers «Sello de garantía»: «Aquí va una: Baconator. Para: Lucía».' })}
      ${frame5({
        x: 96, y: 126, w: 353, titulo: 'Personalización', justify: false,
        items: [
          'Se puede conectar con el cliente con algo tan sencillo como llamarlo por su nombre, esto hace que se sienta reconocido, y permite que sienta cercanía hacia la marca',
          'Stickers con el nombre del cliente junto con su orden.',
        ],
      })}
    </div>`;
}

// --- ENTREGABLE 7 - PROYECTO 5 (Figma 292:157): etapa Post-servicio -------------
function entregable7() {
  return `
    <div class="art" aria-hidden="true">${mar()}</div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      ${resultado()}
      <p class="fx tx-body tx-justify" style="${pos(800, 188, 484)}" data-anim>
        En este caso, el post-servicio era el que necesitaba más refuerzo, por lo que se realizaron diferentes elementos
        de mejora, tanto para el usuario, como para el colaborador interno.
      </p>
      ${etapa({
        x: 276, w: 849, titulo: 'Post-Servicio:',
        guia: { w: 849, l: 120, lw: 627 },
        items: [
          { cx: 120, tw: 171, text: 'Recompensas al usuario' },
          { cx: 431, tw: 157, text: 'Pausas activas (Interno)' },
          { cx: 746, ty: 24, tw: 205, text: 'Encuesta de Satisfacción<br /> para colaboradores (Interna)' },
        ],
      })}
    </div>`;
}

// --- ENTREGABLE 8 - PROYECTO 5 (Figma 297:181) --------------------------------
function entregable8() {
  const app = lamina(
    { x: 279, y: 124, w: 665, h: 590, anim: 'up', cls: 'c5-app', label: 'Póster «¡Premiamos tus puntos! $1 = 1 punto» y celular con la app de Wendy’s: «¡Tienes puntos! Tienes 20 puntos».' },
    (p) => `
      ${p({ x: 279, y: 142, w: 401, src: wendys5 })}
      ${p({ x: 472, y: 124, w: 472, src: wendys4 })}`,
  );

  return `
    <div class="art" aria-hidden="true"></div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">Post-servicio: recompensas al usuario</h2>
      ${app}
      ${frame5({
        x: 102, y: 557, w: 353, titulo: 'Recompensas al usuario', justify: false,
        items: ['Un sistema de puntos por compra, con beneficios clave al acumularlos, brindando una forma de fidelizar al usuario.'],
      })}
      <ul class="fx tx-body c5-vinetas" style="${pos(944, 228, 353)}" data-anim>
        <li>Experiencia personalizada, conectando a la aplicación de Wendy’s, con desafíos temáticos, brindándoles un
          diferenciador clave que conecte con los clientes, además de dar visibilidad a la app.</li>
      </ul>
    </div>`;
}

// --- ENTREGABLE 9 - PROYECTO 5 (Figma 297:192) --------------------------------
function entregable9() {
  return `
    <div class="art" aria-hidden="true">
      ${deco({ x: 0, y: 1, w: 1400, src: dani2, anim: 'fade' })}
    </div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">Post-servicio: pausas activas</h2>
      <p class="sr-only">Ilustración: unas manos sostienen la «Guía de pausas activas para gerentes» de Wendy’s.</p>
      ${frame5({
        x: 861, y: 287, w: 422, titulo: 'Guía de pausas activas para gerentes', justify: false,
        items: [
          'Una guía para uso gerencial, de actividades a realizar al cerrar el turno o durante el día con los colaboradores.',
          'Las actividades fueron construidas y pensadas para que los colaboradores puedan soltar estrés y que se despejen un poco del ambiente de trabajo, manteniendo una actitud positiva y garantizando que el servicio al cliente mejore.',
        ],
      })}
    </div>`;
}

// --- ENTREGABLE 10 - PROYECTO 5 (Figma 298:201) -------------------------------
function entregable10() {
  return `
    <div class="art" aria-hidden="true"></div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">Post-servicio: encuesta de satisfacción</h2>
      ${frame5({
        x: 119, y: 146, w: 522, titulo: 'Encuesta de satisfacción para colaboradores', justify: false,
        items: [
          'Por último se diseñó una encuesta digital, que los gerentes deberán compartir a los colaboradores de manera semanal, en el cual tendrán un espacio para sentirse escuchados, y que puedan colocar qué cosas pueden mejorar para su puesto de trabajo.',
          'El colaborador se siente escuchado, y el gerente tiene lineamientos claros de qué es lo que debe mejorar para que el ambiente laboral sea óptimo.',
          'El impacto positivo se ve reflejado en las mejoras al ambiente interno, lo que crea un ciclo completo y permite que el servicio sea mejor, más eficiente y más satisfactorio para el usuario.',
        ],
      })}
      <!-- Orden del Figma: el QR debajo y el celular encima. -->
      ${photo({ x: 622, y: 467, w: 198, h: 198, src: qrEncuesta, anim: 'zoom', cls: 'fx-qr c5-qr', alt: 'Código QR para abrir la encuesta de satisfacción para colaboradores.' })}
      <!-- Wendys (6) 1: 550 × 687 en el Figma; el frame lo recorta a 644 de alto. -->
      ${photo({ x: 757, y: 146, w: 550, h: 644, src: wendys6, cls: 'c5-cel', alt: 'Celular con la «Encuesta de satisfacción para colaboradores» de Wendy’s abierta en Google Forms.' })}
    </div>`;
}

/** slug de la escena (sale del nombre del frame) → plantilla. */
export const CAPITULO_5 = {
  'inicio-proyecto-5': inicio,
  'texto-proyecto-5': texto,
  'proceso-proyecto-5': proceso,
  'metodologia-proyecto-5': metodologia,
  'resultados-proyecto-5': resultados,
  'entregable-1-proyecto-5': entregable1,
  'entregable-2-proyecto-5': entregable2,
  'entregable-3-proyecto-5': entregable3,
  'entregable-4-proyecto-5': entregable4,
  'entregable-5-proyecto-5': entregable5,
  'entregable-6-proyecto-5': entregable6,
  'entregable-7-proyecto-5': entregable7,
  'entregable-8-proyecto-5': entregable8,
  'entregable-9-proyecto-5': entregable9,
  'entregable-10-proyecto-5': entregable10,
};
