// =============================================================================
// PORTADA (Figma 142:196). La composición («Alejandra Martínez», lettering
// «Portafolio», 2026, «Diseñadora Estratégica» y el marco dorado) es una sola
// imagen en Figma («MARCA ALE-09», 1478 × 834 en -39, -22). Encima va el texto
// real de ayuda para navegar. En el prototipo la portada está quieta y pasa al
// índice con un corte directo.
// =============================================================================
import { pos } from './helpers.js';
import portada from '../../assets/images/portada/portada.webp';

export default function portadaTemplate() {
  return `
    <div class="art portada__art" aria-hidden="true">
      <div class="deco portada__img" style="${pos(-39, -22, 1478, 834)}">
        <img src="${portada}" alt="" width="1478" height="834" decoding="async" fetchpriority="high" />
      </div>
    </div>

    <div class="frame frame--html">
      <h2 class="sr-only">Portafolio 2026 · Diseñadora Estratégica</h2>
      <p class="fx portada__ayuda" style="${pos(764, 689, 560)}">
        <span class="portada__teclas">Utiliza las flechas (← →) para navegar en esta historia</span>
        <span class="portada__toque">Desliza a la izquierda o a la derecha para navegar en esta historia</span>
      </p>
    </div>`;
}
