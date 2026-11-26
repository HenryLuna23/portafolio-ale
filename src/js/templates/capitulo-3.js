// =============================================================================
// CAPÍTULO 3 — Barlleno Tickets
// Figma: sección «PROYECTO 3». «Inicio» leído por MCP; el resto medido sobre el
// video del prototipo (1 px del video = 1 px del frame) porque el MCP llegó a su
// límite del plan Starter. Textos copiados del video.
//
// Animaciones (video del prototipo, 1:03–1:27):
//   · Entre escenas: fundido cruzado (Dissolve de Figma, ~300 ms), sin desplazamientos.
//   · Inicio: tres estrellas que saltan por turno (fundido entre alturas); la sombra se encoge cuando suben.
//   · Inicio → Texto: la arena sube a su nueva altura (Smart Animate).
//   · Proceso ↔ Ilustraciones ↔ Resultados: el kiosco con su estela se desplaza y
//     cambia de tamaño de una escena a otra (Smart Animate).
//   · Lo demás está quieto en el prototipo.
// Estilos en scenes/_capitulo-3.scss (y lo común con el capítulo 2 en _arena.scss).
// =============================================================================
import { pos, photo, deco, breadcrumb, arena, sombra, lamina } from './helpers.js';

import arenaImg from '../../assets/images/capitulo-2/arena.webp';
import estrellaDorada from '../../assets/images/capitulo-2/estrella-dorada.webp';
import marcoRecuadro from '../../assets/images/capitulo-2/marco-recuadro.webp';
import numero3 from '../../assets/images/capitulo-3/numero-3.webp';
import ticketMini from '../../assets/images/capitulo-3/ticket-mini.webp';
import refEvento from '../../assets/images/capitulo-3/ref-evento.webp';
import refInterfaz from '../../assets/images/capitulo-3/ref-interfaz.webp';
import estela from '../../assets/images/capitulo-3/estela.webp';
import estelaResultados from '../../assets/images/capitulo-3/estela-resultados.webp';
import estelaCorta from '../../assets/images/capitulo-3/estela-corta.webp';
import ticket from '../../assets/images/capitulo-3/ticket.webp';
import disco from '../../assets/images/capitulo-3/disco.webp';
import microfono from '../../assets/images/capitulo-3/microfono.webp';
import reflector from '../../assets/images/capitulo-3/reflector.webp';
import laptop from '../../assets/images/capitulo-3/laptop-salazon.webp';
// PROVISIONAL: las dos poses de «Frame 112» recortadas del video (1:09 y 1:10).
// Frame 112 (Figma 556:1124): pensando → «¡ya sé!» (exports de Alejandra, 26/11).
import poseA from '../../assets/images/capitulo-3/resultados-pensando.webp';
import poseB from '../../assets/images/capitulo-3/resultados-idea.webp';
// CAMINANDO (Figma 541:1081): sus dos variantes.
import camina1 from '../../assets/images/capitulo-3/camina-estrella-1.webp';
import camina2 from '../../assets/images/capitulo-3/camina-estrella-2.webp';
// JUMPING STARS (Figma 516:1435): sus seis variantes, con estrellas y sombras.
import salto1 from '../../assets/images/capitulo-3/salto-1.webp';
import salto2 from '../../assets/images/capitulo-3/salto-2.webp';
import salto3 from '../../assets/images/capitulo-3/salto-3.webp';
import salto4 from '../../assets/images/capitulo-3/salto-4.webp';
import salto5 from '../../assets/images/capitulo-3/salto-5.webp';
import salto6 from '../../assets/images/capitulo-3/salto-6.webp';
import qrBarlleno from '../../assets/images/capitulo-3/qr-barlleno.webp';
import webDescubre from '../../assets/images/capitulo-3/web-descubre.webp';
import webChefs from '../../assets/images/capitulo-3/web-chefs.webp';
import webMisTickets from '../../assets/images/capitulo-3/web-mis-tickets.webp';
import estrellaSombrero from '../../assets/images/capitulo-3/estrella-sombrero.webp';

// En el Figma, «Ilustraciones» dice «2. DrinkDer…» (error del archivo): aquí va el del capítulo 3.
const MIGA = '3. Barlleno Tickets';

/** Arena más ancha (curva más suave) que llega hasta abajo; `y` = cima de la duna. */
const duna = (y, cls = '') => arena(arenaImg, { x: -210, y, w: 1820, h: 790 - y + 60, cls });

/** Estela dorada que termina en el kiosco (se mueve entre escenas, ver _capitulo-3.scss). */
const estelaDeco = ({ x, y, w, src, cls = '' }) => deco({ x, y, w, src, cls: `estela ${cls}`, anim: 'fade' });

// --- INICIO - PROYECTO 3 (Figma 153:533) --------------------------------------
function inicio() {
  // JUMPING STARS (instancia 516:1477 en 736, 108 · 660 × 463): las 6 variantes exportadas
  // (estrellas + sombras) apiladas; cada una se ve 1/6 del ciclo y entra con un fundido
  // corto, como el cambio de variante del prototipo.
  const SALTOS = [salto1, salto2, salto3, salto4, salto5, salto6];
  const saltos = `
    <div class="deco saltos" style="${pos(736, 108, 660, 464)}" data-anim="fade">
      ${SALTOS.map((src, k) => `<img class="saltos__v" src="${src}" alt="" width="1320" height="928" style="--k:${k}" decoding="async" />`).join('')}
    </div>`;

  return `
    <div class="art" aria-hidden="true">
      ${arena(arenaImg)}
      <div class="deco inicio-num-img" style="${pos(120, 132, 352)}" data-anim="fade">
        <img src="${numero3}" alt="" width="352" height="414" />
      </div>
      ${saltos}
      ${sombra({ x: 423, y: 659, w: 199, h: 93 })}
      ${deco({ x: 388, y: 484, w: 269, src: estrellaDorada, cls: 'espejo', anim: 'fade' })}
      ${deco({ x: 325, y: 504, w: 127, src: ticketMini, cls: 'ticket-mini', anim: 'fade' })}
    </div>

    <div class="frame frame--html">
      <p class="only-flow tx-eyebrow" data-anim="fade">Capítulo 3</p>
      <p class="fx tx-body tx-cream" style="${pos(466, 138, 200)}" data-anim>
        <strong>Cliente:</strong> Barlleno<br />El Salvador, 2026
      </p>
      <h2 class="fx tx-display tx-cream titulo-2l" style="${pos(462, 196, 520)}" data-anim>Barlleno<br />Tickets</h2>
      <div class="fx tx-body ink" style="${pos(462, 434, 260)}" data-anim>
        <p class="font-bold">Proyecto individual:</p>
        <p class="inicio-team">Alejandra Martínez<br /><a href="mailto:alemar0605@gmail.com">alemar0605@gmail.com</a></p>
      </div>
    </div>`;
}

// --- TEXTO - PROYECTO 3 (Figma 153:541) ---------------------------------------
function texto() {
  return `
    <div class="art" aria-hidden="true">
      ${duna(95, 'duna--texto')}
      <!-- Sombras bajo la niña y cada estrella (en el Figma las tiene; el export no). Medidas
           sobre el export: estrella izq. base (194, 664), niña (373, 674), estrella der. (558, 639). -->
      ${sombra({ x: 139, y: 650, w: 110, h: 28, cls: 'sombra--camina' })}
      ${sombra({ x: 283, y: 660, w: 180, h: 32, cls: 'sombra--camina' })}
      ${sombra({ x: 503, y: 625, w: 112, h: 28, cls: 'sombra--camina' })}
      <!-- CAMINANDO (instancia 541:1090 en 108, 168 · 543 × 522): sus dos variantes. -->
      <div class="deco camina3" style="${pos(108, 168, 543, 522)}" data-anim="fade">
        <img class="camina3__1" src="${camina1}" alt="" width="1086" height="1044" decoding="async" />
        <img class="camina3__2" src="${camina2}" alt="" width="1086" height="1044" decoding="async" />
      </div>
    </div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">Barlleno Tickets: contexto, reto y metodología</h2>

      <article class="fx block-text" style="${pos(138, 138, 484)}" data-anim>
        <h3 class="tx-h2 block-text__title ink">Contexto</h3>
        <p class="tx-body tx-justify">
          Rediseño total de la página de venta de entradas de Barlleno, pensado para que cada punto de contacto del
          usuario fuera simple y satisfactorio. Validada y lanzada en septiembre.
        </p>
      </article>

      <article class="fx block-text" style="${pos(795, 138, 417)}" data-anim>
        <h3 class="tx-h2 block-text__title ink">El reto</h3>
        <p class="tx-body tx-justify">
          Se acercaba un evento grande y las entradas se venderían por esta página. Hacía falta una interfaz clara y
          amigable, donde cada punto de contacto del usuario fuera lo más simple y satisfactorio posible.
        </p>
      </article>

      <article class="fx block-text" style="${pos(795, 337, 417)}" data-anim>
        <h3 class="tx-h2 block-text__title ink">Metodología</h3>
        <p class="tx-body tx-justify">
          Diseño centrado en el usuario. Partió de una investigación de benchmark para identificar las oportunidades
          que simplificaban la experiencia de compra.
        </p>
      </article>

      <section class="fx block-text" style="${pos(795, 522, 484)}" data-anim>
        <h3 class="tx-h2 block-text__title ink">Proceso de diseño</h3>
        <ol class="ucd-fx ucd-fx--azul" aria-label="Etapas del proceso de diseño">
          <li>Benchmark</li>
          <li>Simplificación</li>
          <li>Ilustrar</li>
        </ol>
      </section>
    </div>`;
}

// --- PROCESO - PROYECTO 3 (Figma 153:552) -------------------------------------
function proceso() {
  return `
    <div class="art" aria-hidden="true">
      ${duna(150)}
      ${estelaDeco({ x: 175, y: 132, w: 1160, src: estela, cls: 'estela--proceso' })}
    </div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">Barlleno Tickets: proceso</h2>
      ${photo({ x: 87, y: 50, w: 356, h: 518, src: refEvento, alt: 'Adición del evento: maqueta de la página de Barlleno Tickets con el evento destacado, próximos eventos, sobre nosotros y los pasos para comprar.' })}
      ${photo({ x: 480, y: 83, w: 356, h: 325, src: refInterfaz, alt: 'Construcción de interfaz inicial: pantallas del flujo de compra de entradas.' })}
    </div>`;
}

// --- ILUSTRACIONES - PROYECTO 3 (Figma 236:238) -------------------------------
function ilustraciones() {
  const card = lamina(
    { x: 50, y: 165, w: 1300, h: 480, cls: 'lamina--tarjeta', label: 'Ilustraciones creadas para la página: ticket, bola disco, reflector y micrófono.' },
    (p) => `
      ${p({ x: 70, y: 190, w: 1260, src: marcoRecuadro, cls: 'pieza--marco' })}
      ${p({ x: 1, y: 98, w: 554, src: ticket })}
      ${p({ x: 398, y: 65, w: 367, src: disco })}
      ${p({ x: 748, y: 298, w: 430, src: reflector })}
      ${p({ x: 1165, y: 98, w: 197, src: microfono })}`,
  );

  return `
    <div class="art" aria-hidden="true">
      ${arena(arenaImg, { x: -150, y: -40, w: 1700, h: 900 })}
    </div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">Barlleno Tickets: ilustraciones</h2>
      ${card}
      <p class="fx tx-body caption-centro" style="${pos(450, 662, 500)}" data-anim="fade">Ilustraciones creadas para la página</p>
      <div class="fx only-frame estela-frente estela estela--ilustraciones" style="${pos(0, 488, 1336)}" data-anim="fade" aria-hidden="true">
        <img src="${estelaCorta}" alt="" width="1336" height="302" decoding="async" />
      </div>
    </div>`;
}

// --- RESULTADOS - PROYECTO 3 (Figma 153:575) ----------------------------------
function resultados() {
  return `
    <div class="art" aria-hidden="true">
      ${duna(290)}
      ${estelaDeco({ x: 0, y: 179, w: 1339, src: estelaResultados, cls: 'estela--resultados' })}
      <div class="deco pose2" style="${pos(931, 180, 530, 635)}" data-anim="fade">
        <img class="pose2__a" src="${poseA}" alt="" width="1060" height="1270" decoding="async" />
        <img class="pose2__b" src="${poseB}" alt="" width="1060" height="1270" decoding="async" />
      </div>
    </div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <article class="fx block-text resultado3" style="${pos(119, 97, 1120)}" data-anim>
        <h2 class="tx-h2 block-text__title">Resultado:</h2>
        <p class="tx-body">
          La interfaz fue validada y se lanzó al mercado en septiembre de 2026, lista para la venta de entradas del evento.
        </p>
        <p class="tx-body">
          Se utilizó para la venta de entradas del evento “Salazón” teniendo un rotundo éxito y permitiendo crear una
          reputación tecnológica a la marca.
        </p>
      </article>
      ${photo({ x: 57, y: 268, w: 733, h: 447, src: laptop, alt: 'Página de Barlleno Tickets en una laptop: evento Salazón, El Salvador, con el botón «Obtener tickets».' })}
      ${photo({ x: 641, y: 505, w: 220, h: 220, src: qrBarlleno, anim: 'zoom', cls: 'fx-qr', alt: 'Código QR para abrir Barlleno Tickets.' })}
    </div>`;
}

// --- RESULTADOS EXTRAS - PROYECTO 3 (Figma 171:273) ---------------------------
function resultadosExtras() {
  return `
    <div class="art" aria-hidden="true">
      ${duna(600)}
    </div>

    <div class="frame frame--html">
      ${breadcrumb(MIGA)}
      <h2 class="sr-only">Barlleno Tickets: más pantallas</h2>
      ${photo({ x: 46, y: 90, w: 469, h: 304, src: webDescubre, alt: 'Sección «Descubre» de Barlleno Tickets con un chef y el botón «Obtener tickets».' })}
      ${photo({ x: 46, y: 425, w: 469, h: 302, src: webChefs, alt: 'Sección «Conoce a los chefs» con las tarjetas de Peter Meng y Luis Morales.' })}
      ${photo({ x: 701, y: 118, w: 642, h: 413, src: webMisTickets, alt: '«Mis tickets»: entrada activa para Salazón con la cuenta regresiva en días, horas, minutos y segundos.' })}
      <div class="fx sombrero" style="${pos(542, 447, 320)}" data-anim="fade" aria-hidden="true">
        <img src="${estrellaSombrero}" alt="" width="320" height="343" decoding="async" />
      </div>
    </div>`;
}

/** slug de la escena (sale del nombre del frame) → plantilla. */
export const CAPITULO_3 = {
  'inicio-proyecto-3': inicio,
  'texto-proyecto-3': texto,
  'proceso-proyecto-3': proceso,
  'ilustraciones-proyecto-3': ilustraciones,
  'resultados-proyecto-3': resultados,
  'resultados-extras-proyecto-3': resultadosExtras,
};
