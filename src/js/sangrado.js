// =============================================================================
// Fondos «a sangre» (pantallas anchas)
//
// En pantallas más anchas que el diseño (16:9), el cuadro de 1400 × 790 se centra y
// quedan franjas a los lados. La arena, el mar, el agua y los fondos que en el Figma
// cubren TODO el ancho del cuadro terminaban en su borde y se veían cortados.
// Aquí se estiran solo en horizontal (escala X) hasta los bordes de la pantalla.
// No se toca nada más: personajes, fotos y textos quedan donde los puso el diseño.
//
// Un fondo de ancho completo es una .deco con x ≤ 5 y x + ancho ≥ 1395 (px del Figma).
//   · Arena, mar, agua, velos: se estiran solo a lo ancho (son formas orgánicas).
//   · Fotos a cuadro completo: se agrandan parejo (sin deformar) y se recorta arriba/abajo.
//   · Portada, marco del cierre, patrones, la fila de estrellas y el damero de DrinkDer:
//     no se tocan (se deformarían o se correrían bajo el texto). El damero tiene detrás una
//     copia (.damero-fondo) que sí se estira y rellena los costados.
// =============================================================================

const SIN_SANGRE = '.portada__img, .cierre-marco, .c4-fila, .c6-patron, .damero';

const FRAME_MODE = '(min-width: 900px) and (min-aspect-ratio: 5/4)';
const W = 1400;
const H = 790;

const num = (el, name) => parseFloat(el.style.getPropertyValue(name));

/** @param {ParentNode} root */
export function initSangrado(root = document) {
  const fondos = [...root.querySelectorAll('.art .deco, .c4-kiosco-intro__frame .deco')].filter((el) => {
    const x = num(el, '--x');
    const w = num(el, '--w');
    return Number.isFinite(x) && Number.isFinite(w) && x <= 5 && x + w >= W - 5 && !el.matches(SIN_SANGRE);
  });
  // Foto a cuadro completo: una .deco sin clases propias, con imagen, desde arriba.
  // (Se decide ANTES de agregar la clase deco--sangre.)
  const fotos = new Set(
    fondos.filter((el) => el.classList.length === 1 && el.querySelector('img') && num(el, '--y') <= 5),
  );
  fondos.forEach((el) => el.classList.add('deco--sangre'));

  const media = window.matchMedia(FRAME_MODE);

  const ajustar = () => {
    const frameW = Math.min(window.innerWidth, (window.innerHeight * W) / H);
    const sobra = (window.innerWidth - frameW) / 2; // franja libre a cada lado (px)
    const activo = media.matches && sobra > 0.5;

    fondos.forEach((el) => {
      if (!activo) {
        el.style.removeProperty('scale');
        el.style.removeProperty('transform-origin');
        return;
      }
      const x = num(el, '--x');
      const w = num(el, '--w');
      // Lo que ya sobresale del cuadro por cada lado (en px del Figma).
      const sobraIzq = Math.max(0, -x);
      const sobraDer = Math.max(0, x + w - W);
      const falta = (sobra * W) / frameW; // franja libre en px del Figma
      const extra = Math.max(0, falta - Math.min(sobraIzq, sobraDer));
      const sx = (w + 2 * extra) / w;
      // Origen en el centro del cuadro (x = 700), relativo a la propia capa.
      const origen = ((W / 2 - x) / w) * 100;
      el.style.setProperty('scale', fotos.has(el) ? `${sx.toFixed(4)}` : `${sx.toFixed(4)} 1`);
      el.style.setProperty('transform-origin', `${origen.toFixed(2)}% 50%`);
    });
  };

  ajustar();
  window.addEventListener('resize', ajustar, { passive: true });
  media.addEventListener('change', ajustar);
}
