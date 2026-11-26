// =============================================================================
// CAPÍTULO 4 — MIRA: Wanted Design, NY
// Figma: sección «PROYECTO 4» (docs/figma-estructura.xml). Posiciones y textos del
// XML; lo que el XML no trae (cortes de línea, colores, capas) se midió sobre el
// video del prototipo (1 px del video recortado = 1 px del frame).
//
// Animaciones (video del prototipo, 1:18–1:51):
//   · Entre escenas: fundido cruzado (Dissolve de Figma, ~300 ms), sin desplazamientos.
//     Kiosco 3 → Inicio 4 (1:19.7) también es un fundido: el kiosco grande se
//     desvanece en su sitio y el pequeño («image 76») aparece arriba a la derecha.
//     Inicio → Texto → Metodología: la arena NO se desliza, también se funde.
//   · Inicio (1:20–1:24): la niña con la estrella (Frame 114) alterna sus dos
//     variantes (Smart Animate 0.2 s, ciclo ~1.13 s).
//   · Metodología (1:26.8–1:34.6): la fila de estrellas dobladas (ASOMO / FILA DE
//     ESTRELLAS) avanza a saltos hacia la derecha cada ~0.85 s alternando estrella
//     doblada / erguida; a los ~1.9 s la niña entra deslizándose desde la izquierda
//     (0.38 s) y se queda asomada detrás de las estrellas.
//   · Mar: una sola ola (delantera, ciclo 1.2 s) de Texto a Proceso parte 2; Resultados
//     y Resultados extra ya no llevan mar sino estrellas (prototipo 26/11).
//   · Proceso parte 2: la niña lanza la estrella junto al logo (LANZA).
// Estilos en scenes/_capitulo-4.scss (y lo común en _arena.scss).
// =============================================================================
import { pos, photo, deco, fadeWave, breadcrumb, arena, sombra } from './helpers.js';

import numero4 from '../../assets/images/capitulo-4/4.webp';
import arenaInicioAtras from '../../assets/images/capitulo-4/image-57.webp'; // image 57 (Inicio)
import arenaInicio from '../../assets/images/capitulo-4/image-56.webp'; // image 56 (Inicio)
import arenaTextoAtras from '../../assets/images/capitulo-4/image-57-1.webp'; // image 57 (Texto)
import arenaTexto from '../../assets/images/capitulo-4/image-56-1.webp'; // image 56 (Texto)
import arenaMetodologia from '../../assets/images/capitulo-4/image-56-2.webp'; // image 56 (Metodología)
import kioscoMini from '../../assets/images/capitulo-4/image-76.webp';
// Frame 114 (Figma 563:1215): sus dos variantes (exports de Alejandra, 26/11).
import saludaA from '../../assets/images/capitulo-4/saluda-1.webp';
import saludaB from '../../assets/images/capitulo-4/saluda-2.webp';
// Frame 113 (Figma 556:1171): el kiosco queda fijo («image 76») y solo se mueven las dos
// estrellas de delante. Las 5 exportaciones son en realidad 2 poses («image 77» = 77-1 =
// 77-2 y 77-3 = 77-4, comparadas píxel a píxel), así que se alternan esas dos.
import kioscoFijo from '../../assets/images/capitulo-3/kiosco-fijo.webp';
import kioscoEstrellasA from '../../assets/images/capitulo-3/kiosco-estrellas-1.webp';
import kioscoEstrellasB from '../../assets/images/capitulo-3/kiosco-estrellas-4.webp';
// El ticket que la estrella sostiene (el mismo dibujo que en el Inicio del capítulo 3).
import ticketMini from '../../assets/images/capitulo-3/ticket-mini.webp';
// Estrella de la fila de Metodología: doblada («fila estrellas cami») y erguida («image 80»).
import estrellaDoblada from '../../assets/images/capitulo-4/fila-estrella-doblada.webp';
import estrellaErguida from '../../assets/images/capitulo-4/fila-estrella-erguida.webp';
// ASOMO · Variant2: la niña que se asoma («image 81»).
import asomoNina from '../../assets/images/capitulo-4/asomo-nina.webp';
import arenaKiosco from '../../assets/images/capitulo-2/arena.webp';
// LANZA (Figma 637:1211): variantes exportadas por Alejandra (Property 1=Default…Variant4).
import lanzaDefault from '../../assets/images/capitulo-4/lanza-default.webp';
import lanzaV2 from '../../assets/images/capitulo-4/lanza-v2.webp';
import lanzaBrazos from '../../assets/images/capitulo-4/lanza-brazos.webp'; // Variant4 sin la estrella
import lanzaEstrella from '../../assets/images/capitulo-4/lanza-estrella.webp'; // la estrella de Variant4
import fotoMetro from '../../assets/images/capitulo-4/wanted-design-1-1.webp';
import mapaRecorrido from '../../assets/images/capitulo-4/ref.webp';
import bocetos from '../../assets/images/capitulo-4/group5-mira-05192026-2-1.webp';
import logoMira from '../../assets/images/capitulo-4/image-49.webp';
import fotoCalle from '../../assets/images/capitulo-4/group5-mira-05192026-5-1.webp';
import prototipo from '../../assets/images/capitulo-4/prototipo-wanted-design-1.webp';
import fotoBanca from '../../assets/images/capitulo-4/group5-mira-05192026-8-1.webp';
import fotoReflejo from '../../assets/images/capitulo-4/group5-mira-05192026-6-1.webp';
import fotoEstudio from '../../assets/images/capitulo-4/group5-mira-05192026-7-1.webp';
// Mar: las mismas 3 variantes de OLEAJE del capítulo 1.
import oleaje1 from '../../assets/images/capitulo-1/oleaje-1.webp';
import oleaje2 from '../../assets/images/capitulo-1/oleaje-2.webp';
import oleaje3 from '../../assets/images/capitulo-1/oleaje-3.webp';

// En el Figma la miga dice «MIRA: Wanted Design, NY»; en el prototipo, con el número.
const MIGA = '4. MIRA: Wanted Design, NY';

/** Una sola ola (instancia de OLEAJE en y 738): Texto, Metodología, Proceso y Proceso parte 2. */
const olaSola = () => fadeWave('front', [oleaje3, oleaje2, oleaje1], 738);

/** Arena exportada recortada al frame: va de `y` hasta el borde inferior (1400 de ancho). */
const duna = (src, y, cls = '') => arena(src, { x: 0, y, w: 1400, h: 790 - y, cls });

/** Paso numerado («01 · Título · texto»). */
const paso = ({ x, y, w, n, titulo, texto }) => `
  <article class="fx paso" style="${pos(x, y, w)}" data-anim>
    <p class="tx-num" aria-hidden="true">${n}</p>
    <h3 class="tx-h3"><span class="sr-only">${n}. </span>${titulo}</h3>
    <p class="tx-body tx-justify">${texto}</p>
  </article>`;

// --- INICIO - PROYECTO 4 (Figma 231:77) ---------------------------------------
function inicio() {
  return `
    <div class="art" aria-hidden="true">
      ${duna(arenaInicioAtras, 185)}
      ${duna(arenaInicio, 434, 'c4-arena-frente')}
      <div class="deco inicio-num-img" style="${pos(125, 181, 298.5)}" data-anim="fade">
        <img src="${numero4}" alt="" width="299" height="393" />
      </div>
      ${deco({ x: 1226, y: 50, w: 114, src: kioscoMini, anim: 'fade' })}
      ${sombra({ x: 373, y: 740, w: 203, h: 103 })}
      ${sombra({ x: 285, y: 746, w: 203, h: 103 })}
      <!-- Frame 114 (instancia 563:1220 en 243, 456 · 280 × 332): la niña saluda alternando
           sus dos variantes. -->
      <div class="deco c4-saluda" style="${pos(243, 456, 280, 332)}" data-anim="fade">
        <img class="c4-saluda__a" src="${saludaA}" alt="" width="560" height="664" decoding="async" />
        <img class="c4-saluda__b" src="${saludaB}" alt="" width="560" height="664" decoding="async" />
      </div>
    </div>

    <!-- Entrada desde el capítulo 3 (video 1:16–1:20, «CIERRE ILUSTRACIÓN», Figma 556:1141):
         primer plano del kiosco con la estrella dentro; ~2.6 s después se funde a MIRA en la
         misma escena. Solo aparece cuando se llega desde «Resultados extras» del capítulo 3. -->
    <div class="c4-kiosco-intro" aria-hidden="true">
      <div class="c4-kiosco-intro__frame">
        ${arena(arenaKiosco, { x: -210, y: 415, w: 1820, h: 435 })}
        <!-- Frame 113 (instancia 556:1192 en 336, 30 · 766 × 920): kiosco fijo y, delante,
             las dos estrellas alternando sus 2 poses (fundido como el mar, sin transparencias). -->
        <div class="deco c4-kiosco" style="${pos(608, 30, 494, 849)}">
          <img src="${kioscoFijo}" alt="" width="988" height="1698" decoding="async" />
        </div>
        <!-- Ticket en la mano de la estrella: va entre el kiosco y las estrellas, y sigue su
             movimiento (posición y giro medidos sobre las variantes Default y Variant4). -->
        <div class="deco c4-kiosco-ticket" style="${pos(681.5, 638.5, 149.5, 105)}">
          <img src="${ticketMini}" alt="" width="260" height="183" decoding="async" />
        </div>
        <div class="deco c4-kiosco-estrellas" style="${pos(336, 592, 431, 359)}">
          <img class="c4-kiosco-estrellas__v c4-kiosco-estrellas__v--a" src="${kioscoEstrellasA}" alt="" width="862" height="718" decoding="async" />
          <img class="c4-kiosco-estrellas__v c4-kiosco-estrellas__v--b" src="${kioscoEstrellasB}" alt="" width="862" height="718" decoding="async" />
        </div>
      </div>
    </div>

    <div class="frame frame--html">
      <p class="only-flow tx-eyebrow" data-anim="fade">Capítulo 4</p>
      <h2 class="fx tx-cream" style="${pos(462, 226, 795)}" data-anim>
        <span class="tx-display block">MIRA:</span>
        <span class="tx-h2 block c4-subtitulo">Wanted Design, NY</span>
      </h2>

      <p class="fx tx-body c4-cliente" style="${pos(892, 339, 248)}" data-anim>
        <strong>Cliente: ICFF, Wanted Design</strong><br />Nueva York, Estados Unidos, 2026
      </p>

      <div class="fx tx-body" style="${pos(462, 404, 821)}" data-anim>
        <p class="font-bold">Proyecto Grupal:</p>
        <div class="team c4-team">
          <p style="--cw:201">Alejandra Martínez<br />Escuela Mónica Herrera<br /><a href="mailto:alemar0605@gmail.com">alemar0605@gmail.com</a></p>
          <span class="team__divider" aria-hidden="true"></span>
          <p style="--cw:149">Tanja Morales<br />CENTRO - México</p>
          <span class="team__divider" aria-hidden="true"></span>
          <p style="--cw:204">Batu Alpas<br />School of Visual Arts - NYC,<br />Estados Unidos</p>
          <span class="team__divider" aria-hidden="true"></span>
          <p style="--cw:204">Izzy Li<br />Ohio State University -<br />Ohio, Estados Unidos</p>
        </div>
      </div>
    </div>`;
}

// --- TEXTO - PROYECTO 4 (Figma 231:86) ----------------------------------------
function texto() {
  return `
    <div class="art" aria-hidden="true">
      ${duna(arenaTextoAtras, 295)}
      ${duna(arenaTexto, 544)}
      ${olaSola()}
    </div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">MIRA: contexto y reto</h2>

      <article class="fx block-text" style="${pos(138, 149, 512)}" data-anim>
        <h3 class="tx-h2 block-text__title">Contexto</h3>
        <p class="tx-body tx-justify">
          En cuatro días y en equipo, diseñamos una pieza que restringe el uso del celular para que las personas
          puedan observar sus alrededores. Empezó mirando la ciudad, no dibujando un objeto.
        </p>
      </article>

      <article class="fx block-text c4-reto" style="${pos(138, 386, 512)}" data-anim>
        <h3 class="tx-h2 block-text__title ink">El reto</h3>
        <p class="tx-body">
          El reto era salir a explorar las calles del centro de Manhattan, en busca de algo que nos llamara la
          atención, buscando puntos de mejora en la actividad cotidiana de los habitantes y visitantes.
        </p>
        <p class="tx-body">
          Al observar comportamientos en la ciudad identificamos un patrón: la falta de presencia. Muchas personas
          están en el celular y dejan de percibir lo que ocurre a su alrededor. La oportunidad fue diseñar un
          producto que devolviera esa atención al momento y al entorno.
        </p>
      </article>

      ${photo({ x: 757, y: 169, w: 491, h: 457, src: fotoMetro, alt: 'Pasajero del metro de Nueva York de pie, con el celular en la mano conectado a un cable: la falta de presencia que observamos.' })}
    </div>`;
}

// --- METODOLOGÍA - PROYECTO 4 (Figma 231:104) ---------------------------------
// ASOMO (590:1240) = FILA DE ESTRELLAS (590:1115) + la niña que se asoma.
// La fila se arma con 7 copias de la primera estrella del export (cada 269 px, de
// x −538 a 1076) para poder avanzar sin huecos; la pista entera salta de 54 en 54 px
// (5 saltos = 269 px = una estrella, así el bucle no se nota).
const ESTRELLA_PASO = 269;

function filaEstrellas({ x = 0, y = 303, w = 1400, h = 409, cls = '' } = {}) {
  const celdas = Array.from({ length: 7 }, (_, i) => (i - 2) * ESTRELLA_PASO)
    .map((x) => `
      <span class="c4-fila__estrella" style="left:${(x / 1400) * 100}%">
        <img class="c4-fila__doblada" src="${estrellaDoblada}" alt="" width="508" height="514" decoding="async" />
        <img class="c4-fila__erguida" src="${estrellaErguida}" alt="" width="412" height="446" decoding="async" />
      </span>`)
    .join('');
  return `
    <div class="deco c4-fila ${cls}" style="${pos(x, y, w, h)}" data-anim="fade">
      <div class="c4-fila__salto">
        <div class="c4-fila__pista">${celdas}</div>
      </div>
    </div>`;
}

function metodologia() {
  return `
    <div class="art" aria-hidden="true">
      ${duna(arenaMetodologia, 544)}
      <!-- Niña que se asoma (ASOMO · Variant2): «image 81», en (406, 32) dentro de ASOMO. -->
      <div class="deco c4-asomo-nina" style="${pos(406, 335, 359, 345)}" data-anim="fade">
        <img src="${asomoNina}" alt="" width="718" height="690" decoding="async" />
      </div>
      ${filaEstrellas()}
      ${olaSola()}
    </div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">MIRA: metodología y proceso de diseño</h2>

      <article class="fx block-text c4-centro" style="${pos(170, 171, 440)}" data-anim>
        <h3 class="tx-h2 block-text__title">Metodología</h3>
        <p class="tx-body">
          <strong>Design Thinking</strong>, empezando por lo más básico: observar. Antes de proponer nada, estudiamos
          cómo se comportan las personas en la ciudad.
        </p>
      </article>

      <section class="fx block-text c4-proceso-diseno" style="${pos(679, 136, 551)}" data-anim>
        <h3 class="tx-h2 block-text__title">Proceso de diseño</h3>
        <ol class="ucd-fx c4-ucd" aria-label="Etapas del proceso de diseño">
          <li>Empatizar</li>
          <li>Definir</li>
          <li>Idear</li>
          <li>Prototipar</li>
          <li>Validar</li>
        </ol>
      </section>
    </div>`;
}

// --- PROCESO - PROYECTO 4 (Figma 240:304) -------------------------------------
// Prototipo (video 26/11): arena desde y 544, una sola ola y la niña grande abrazando la
// estrella (LANZA · Default) entre el texto y el mapa.
function proceso() {
  return `
    <div class="art" aria-hidden="true">
      ${duna(arenaMetodologia, 544)}
      ${sombra({ x: 560, y: 628, w: 180, h: 54 })}
      ${olaSola()}
    </div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">MIRA: proceso</h2>
      ${paso({
        x: 80, y: 82, w: 543, n: '01', titulo: 'Observar',
        texto: 'Estudiamos comportamientos en la ciudad. Utilizando una aplicación proporcionada por ICFF recopilamos datos en nuestro recorrido, como distancia recorrida, pausas realizadas, ritmo, puntos de calor en el mapa, sonidos e imágenes que captaron nuestra atención.',
      })}
      ${paso({
        x: 80, y: 348, w: 547, n: '02', titulo: 'Identificar el patrón',
        texto: 'Definimos el problema: la falta de presencia por el uso del celular.',
      })}
      <figure class="fx caption-fig c4-mapa" style="${pos(768, 127, 540)}" data-anim>
        <figcaption class="tx-body">Mapa del recorrido - Unseen App</figcaption>
        <img class="c4-mapa__img" src="${mapaRecorrido}" width="540" height="452" loading="lazy" decoding="async"
             alt="Mapa del recorrido en la app Unseen: capas de puntos de calor, fotos y el mapa de las calles recorridas en Manhattan." />
      </figure>
    </div>

    <!-- La niña va DELANTE del mapa (en el prototipo su pelo lo tapa). -->
    <div class="art art--frente" aria-hidden="true">
      <div class="deco c4-abraza" style="${pos(484, -319, 402, 979)}" data-anim="fade">
        <img src="${lanzaDefault}" alt="" width="340" height="828" decoding="async" />
      </div>
    </div>`;
}

// --- PROCESO PARTE 2 - PROYECTO 4 (Figma 240:344) -----------------------------
// Figma (MCP, 26/11): arena «image 56» en y 544, una ola en y 738, logo «image 49» en
// (127, 200), «Frame 8» (03 · Diseñar la pieza) en (764, 144), bocetos en (764, 285),
// FILA DE ESTRELLAS en (0, 628) 623 × 102 y la niña LANZA en (596, 251) 170 × 412.
// LANZA (video 26/11): Default (abraza la estrella) → Variant2 (la sostiene al frente)
// → la lanza hacia arriba y la estrella queda junto al logo (Variant3 → Variant4).
// La estrella va en una capa propia para que viaje (Smart Animate) en vez de fundirse.
function procesoParte2() {
  return `
    <div class="art" aria-hidden="true">
      ${duna(arenaMetodologia, 544)}
      <!-- FILA DE ESTRELLAS (633:1169 en 0, 628 · 623 × 102): la MISMA fila que camina en
           Metodología, a escala 0.398 (623 / 1566): mismas estrellas, mismo paso. -->
      ${filaEstrellas({ x: 0, y: 574.5, w: 557, h: 162.7, cls: 'c4-fila--mini' })}
      ${sombra({ x: 628, y: 650, w: 110, h: 34 })}
      ${olaSola()}
    </div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">MIRA: diseño de la pieza</h2>
      ${photo({ x: 127, y: 200, w: 554, h: 257, src: logoMira, anim: 'fade', cls: 'c4-logo', alt: 'Logotipo de MIRA: «look down ↓ to look up ↑».' })}
      <article class="fx paso paso--fila" style="${pos(764, 144, 498)}" data-anim>
        <p class="tx-num" aria-hidden="true">03</p>
        <div>
          <h3 class="tx-h3"><span class="sr-only">03. </span>Diseñar la pieza</h3>
          <p class="tx-body tx-justify">
            Creamos en equipo un producto que restringe el uso del celular para que las personas miren a su alrededor.
          </p>
        </div>
      </article>
      ${photo({ x: 764, y: 285, w: 554, h: 343, src: bocetos, alt: 'Bocetos a lápiz de la pieza pegados en la pared, con una nota adhesiva azul que dice «EAR».' })}
    </div>

    <!-- LANZA va DELANTE del logo: la estrella queda encima de la «A». -->
    <div class="art art--frente" aria-hidden="true">
      <div class="deco c4-lanza" style="${pos(596, 251, 170, 414)}" data-anim="fade">
        <img class="c4-lanza__default" src="${lanzaDefault}" alt="" width="340" height="828" decoding="async" />
        <img class="c4-lanza__v2" src="${lanzaV2}" alt="" width="340" height="828" decoding="async" />
        <img class="c4-lanza__brazos" src="${lanzaBrazos}" alt="" width="340" height="828" decoding="async" />
        <img class="c4-lanza__estrella" src="${lanzaEstrella}" alt="" width="186" height="174" decoding="async" />
        <img class="c4-lanza__alta" src="${lanzaEstrella}" alt="" width="186" height="174" decoding="async" />
      </div>
    </div>`;
}

/**
 * Estrella amarilla suelta (la de LANZA). Centro (x, y) y ancho en px del Figma.
 * Sube y baja como la estrella del logo: dos capas (abajo / 10 px más arriba) que se
 * alternan sin transparencias (`c4-flota-a/b`).
 */
const estrella = (x, y, w = 88, cls = '') => {
  const h = Math.round((w * 174) / 186);
  return `<div class="deco c4-estrella ${cls}" style="${pos(Math.round(x - w / 2), Math.round(y - h / 2), w, h)}" data-anim="fade">
      <span class="c4-estrella__flota">
        <img class="c4-estrella__baja" src="${lanzaEstrella}" alt="" width="186" height="174" decoding="async" />
        <img class="c4-estrella__alta" src="${lanzaEstrella}" alt="" width="186" height="174" decoding="async" />
      </span>
    </div>`;
};

// --- RESULTADOS - PROYECTO 4 (Figma 231:123) ----------------------------------
// Erratas corregidas: «llego» → «llegó», «ver que hay arriba» → «ver qué hay arriba».
// Prototipo (videos 26/11): ya sin mar. La estrella de arriba llega volando desde el logo
// de la escena anterior; las otras aparecen una a una (abajo a la izquierda +1.1 s, abajo
// al centro +1.9 s y la de la esquina de la foto +3.5 s).
function resultados() {
  return `
    <div class="art" aria-hidden="true">
      ${estrella(702, 227, 88, 'c4-estrella--viene-25')}
      ${estrella(238, 726, 88, 'c4-estrella--aparece c4-estrella--t1')}
      ${estrella(499, 633, 88, 'c4-estrella--aparece c4-estrella--t2')}
    </div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <article class="fx block-text c4-resultado" style="${pos(115, 133, 484)}" data-anim>
        <h2 class="tx-h2 block-text__title">Resultado:</h2>
        <div class="tx-body tx-justify c4-parrafos">
          <p>Un prototipo de primer nivel de una pieza de diseño industrial, creada en 4 días, que invita a las personas a volver a mirar.</p>
          <p>
            Funciona como un bloqueador de vista, que obliga a las personas a mirar hacia el frente, y limita la visión
            hacia abajo, evitando que las personas vean el celular, además fue pensada para poseer una superficie
            reflejante, que no permita que rebote la luz solar, y permite que las personas puedan ver qué hay arriba de
            ellas en su vista periférica, si hay algo que llame su atención, deberán ver hacia arriba.
          </p>
          <p class="font-bold">El prototipo ‘Mira’ llegó a los tres finalistas de la feria por el premio al mejor proyecto.</p>
          <p>Un buen objeto parte de observar un comportamiento, no de imaginar una forma.</p>
        </div>
      </article>
      ${photo({ x: 861, y: 142, w: 409, h: 495, src: fotoCalle, alt: 'Una mujer en una calle de Nueva York con el prototipo de cartón de MIRA sobre los ojos.' })}
      ${photo({ x: 688, y: 440, w: 424, h: 278, src: prototipo, cls: 'c4-prototipo', alt: 'El prototipo de cartón de MIRA, con la visera que bloquea la vista hacia abajo.' })}
      <div class="only-frame" aria-hidden="true">${estrella(1229, 650, 88, 'c4-estrella--aparece c4-estrella--t3')}</div>
    </div>`;
}

// --- RESULTADOS EXTRA - PROYECTO 4 (Figma 231:132) ----------------------------
// En el video la foto de estudio (7) va encima de la de la calle (6).
function resultadosExtra() {
  return `
    <div class="art" aria-hidden="true"></div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">MIRA: la pieza en uso</h2>
      ${photo({ x: 81, y: 61, w: 519, h: 667, src: fotoBanca, alt: 'Tres personas en una banca de Nueva York: dos miran el celular y una, con MIRA puesta, mira hacia arriba.' })}
      ${photo({ x: 634, y: 61, w: 362, h: 392, src: fotoReflejo, alt: 'Una mujer en la calle con la versión reflejante de MIRA mira por encima del hombro.' })}
      ${photo({ x: 922, y: 216, w: 380, h: 473, src: fotoEstudio, alt: 'Una modelo con la pieza MIRA plateada sobre fondo blanco.' })}
      <!-- Estrellas en las esquinas de las fotos (prototipo 26/11): van delante de las fotos. -->
      <div class="only-frame" aria-hidden="true">
        ${estrella(111, 671, 88, 'c4-estrella--de-26 c4-estrella--d1')}
        ${estrella(607, 460, 88, 'c4-estrella--de-26 c4-estrella--d2')}
        ${estrella(909, 489, 88, 'c4-estrella--de-26 c4-estrella--d3')}
        ${estrella(757, 623, 88, 'c4-estrella--nueva')}
        ${estrella(1234, 688, 88, 'c4-estrella--de-26 c4-estrella--d4')}
      </div>
    </div>`;
}

/** slug de la escena (sale del nombre del frame) → plantilla. */
export const CAPITULO_4 = {
  'inicio-proyecto-4': inicio,
  'texto-proyecto-4': texto,
  'metodologia-proyecto-4': metodologia,
  'proceso-proyecto-4': proceso,
  'proceso-parte-2-proyecto-4': procesoParte2,
  'resultados-proyecto-4': resultados,
  'resultados-extra-proyecto-4': resultadosExtra,
};
