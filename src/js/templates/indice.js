// =============================================================================
// ÍNDICE (Figma 142:215) — reconstruido en HTML.
// En Figma es una imagen plana («MARCA ALE-10»); aquí cada capítulo es texto
// real y un botón que lleva a su primera escena.
// El lettering «índice» y el logo «ale» son ilustraciones: se recortaron del
// export (design-exports/inicio/INDICE.png). Reemplazar por los PNG originales
// con transparencia cuando estén.
// =============================================================================
import { pos } from './helpers.js';
import titulo from '../../assets/images/indice/indice-titulo.webp';
import logoAle from '../../assets/images/indice/logo-ale.webp';

// Texto de cada capítulo tal cual el Figma: [normal, negrita] y su orden.
const CAPITULOS = [
  { n: 1, x: 49, y: 315, parts: [['b', 'TABOT:'], ['br'], ['', 'Análisis y rediseño del chatbot en la banca']] },
  { n: 2, x: 331, y: 315, parts: [['b', 'Drinkder']] },
  { n: 3, x: 599, y: 315, parts: [['', 'Barlleno '], ['b', 'Tickets']] },
  { n: 4, x: 846, y: 315, parts: [['b', 'MIRA:'], ['br'], ['', 'WANTED DESIGN NY']] },
  // Orden nuevo (24/11/2026): el Figma del índice aún muestra el anterior
  // (05 ITD, 06 Moodle, 08 Wendy's); los capítulos ya se renumeraron.
  { n: 5, x: 49, y: 505, parts: [['', 'Wendy’s:'], ['br'], ['b', 'Premium Brands']] },
  { n: 6, x: 331, y: 505, parts: [['b', 'ITD Bootcamp']] },
  { n: 7, x: 599, y: 505, parts: [['', 'Clínica Parroquial'], ['br'], ['b', 'Cristo Redentor']] },
  { n: 8, x: 846, y: 505, parts: [['', 'Rediseño '], ['b', 'de moodle']] },
  { n: 9, x: 1094, y: 505, parts: [['', 'Diseños y colecciones'], ['br'], ['b', 'para perfiles específicos']] },
];

const renderParts = (parts) =>
  parts.map(([tag, text]) => (tag === 'br' ? '<br />' : tag === 'b' ? `<strong>${text}</strong>` : text)).join('');

/** Estrella de contorno con puntas redondeadas (arriba a la derecha del índice). */
function roundedStar({ cx, cy, outer, inner, startDeg, radius }) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = ((startDeg + i * 36) * Math.PI) / 180;
    const r = i % 2 ? inner : outer;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });
  // Cada vértice se reemplaza por una curva: entra y sale `radius` px antes/después.
  const towards = ([ax, ay], [bx, by], d) => {
    const len = Math.hypot(bx - ax, by - ay);
    return [ax + ((bx - ax) * d) / len, ay + ((by - ay) * d) / len];
  };
  let d = '';
  pts.forEach((p, i) => {
    const prev = pts[(i + 9) % 10];
    const next = pts[(i + 1) % 10];
    const r = i % 2 ? radius * 0.6 : radius;
    const a = towards(p, prev, r);
    const b = towards(p, next, r);
    d += `${i ? 'L' : 'M'}${a[0].toFixed(1)} ${a[1].toFixed(1)} Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)} `;
  });
  return `${d}Z`;
}

/**
 * @param {{ gotoChapter: (n: number) => number | undefined }} ctx
 */
export default function indice({ gotoChapter }) {
  const star = roundedStar({ cx: 1335, cy: 70, outer: 185, inner: 95, startDeg: 186, radius: 28 });

  const items = CAPITULOS.map(({ n, x, y, parts }) => {
    const index = gotoChapter(n);
    const disabled = index === undefined ? 'disabled' : '';
    const num = String(n).padStart(2, '0');
    return `
      <li class="fx indice__item" style="${pos(x, y, n === 9 ? 300 : 240)}" data-anim="up">
        <button type="button" class="indice__btn" data-goto="${index ?? ''}" ${disabled}>
          <span class="indice__label">Capítulo</span>
          <span class="indice__num" aria-hidden="true">${num}</span>
          <span class="indice__title">${renderParts(parts)}</span>
          <span class="sr-only">(capítulo ${n})</span>
        </button>
      </li>`;
  }).join('');

  return `
    <div class="art" aria-hidden="true">
      <svg class="indice__star" viewBox="0 0 1400 790" preserveAspectRatio="xMidYMid slice" data-anim="zoom">
        <path d="${star}" />
      </svg>
    </div>

    <div class="frame frame--html">
      <h2 class="fx indice__heading" style="${pos(35, 55, 567)}" data-anim="zoom">
        <img src="${titulo}" alt="Índice" width="567" height="202" />
      </h2>

      <nav aria-label="Capítulos del portafolio">
        <ol class="indice__list">${items}</ol>
      </nav>

      <img class="fx indice__logo" style="${pos(627, 682, 146)}" src="${logoAle}"
           alt="ale" width="146" height="80" data-anim="up" />
    </div>`;
}
