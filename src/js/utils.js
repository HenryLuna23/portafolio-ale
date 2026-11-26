/** Atajos de selección. */
export const qs = (selector, root = document) => root.querySelector(selector);
export const qsa = (selector, root = document) => [...root.querySelectorAll(selector)];

export const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

/** ¿La persona pidió menos movimiento? (se evalúa en vivo, puede cambiar) */
const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
export const prefersReducedMotion = () => reducedMotionQuery.matches;

/**
 * Convierte un tiempo CSS ("900ms", "0.9s") a milisegundos.
 * @param {string} value
 * @returns {number}
 */
export function parseTime(value) {
  const str = String(value).trim();
  const num = parseFloat(str);
  if (Number.isNaN(num)) return 0;
  return str.endsWith('ms') ? num : num * 1000;
}

/**
 * Lee una variable CSS de tiempo del elemento (o de :root) en milisegundos.
 * Así la duración vive solo en _tokens.scss.
 */
export function cssTime(name, el = document.documentElement) {
  return parseTime(getComputedStyle(el).getPropertyValue(name));
}

/** ¿El foco está en un campo donde las flechas tienen otro significado? */
export function isEditable(el) {
  if (!(el instanceof HTMLElement)) return false;
  return el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName);
}

/**
 * Precarga las imágenes de una escena (img, source y fondos con data-bg).
 * Las imágenes de escenas lejanas llevan loading="lazy"; esto adelanta las vecinas.
 */
export function preloadScene(scene) {
  if (!scene || scene.dataset.preloaded) return;
  scene.dataset.preloaded = 'true';

  qsa('img', scene).forEach((img) => {
    // Solo se adelanta la descarga. No se llama a img.decode(): decodificar una imagen
    // mientras su escena está oculta hacía que el navegador no la volviera a pintar
    // al mostrarse (se quedaba en blanco hasta hacer scroll).
    if (img.loading === 'lazy') img.loading = 'eager';
  });

  qsa('[data-bg]', scene).forEach((el) => {
    const image = new Image();
    image.src = el.dataset.bg;
    el.style.backgroundImage = `url("${el.dataset.bg}")`;
  });
}
