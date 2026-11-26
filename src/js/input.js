import { isEditable } from './utils.js';

/**
 * Conecta teclado, swipe (pantallas táctiles) y (opcional) rueda con el SceneController.
 * No hay flechas en pantalla: en escritorio se navega solo con ← y → del teclado.
 * Devuelve una función para desconectar todo.
 *
 * Botones en el HTML:
 *   <button data-nav="prev">  ·  <button data-nav="next">  ·  <button data-goto="3">
 *
 * @param {import('./scene-controller.js').SceneController} scenes
 * @param {typeof import('./config.js').CONFIG} config
 */
export function bindInput(scenes, config) {
  const controller = new AbortController();
  const { signal } = controller;

  // --- Teclado ---------------------------------------------------------------
  const keyMap = {
    ArrowRight: () => scenes.next(),
    ArrowLeft: () => scenes.prev(),
    ...(config.verticalArrows && {
      ArrowDown: () => scenes.next(),
      ArrowUp: () => scenes.prev(),
      PageDown: () => scenes.next(),
      PageUp: () => scenes.prev(),
    }),
    ...(config.homeEnd && {
      Home: () => scenes.first(),
      End: () => scenes.last(),
    }),
  };

  window.addEventListener(
    'keydown',
    (event) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      if (isEditable(event.target)) return;
      const action = keyMap[event.key];
      if (!action) return;
      event.preventDefault();
      // Mantener la tecla apretada no dispara una ráfaga de escenas.
      if (event.repeat) return;
      action();
    },
    { signal },
  );

  // --- Botones (delegación) --------------------------------------------------
  document.addEventListener(
    'click',
    (event) => {
      const target = event.target instanceof Element ? event.target : null;
      const nav = target?.closest('[data-nav]');
      if (nav) {
        nav.dataset.nav === 'next' ? scenes.next() : scenes.prev();
        return;
      }
      const goto = target?.closest('[data-goto]');
      if (goto) scenes.goTo(Number(goto.dataset.goto));
    },
    { signal },
  );

  // --- Swipe horizontal (táctil y lápiz) ---------------------------------------
  let start = null;

  scenes.root.addEventListener(
    'pointerdown',
    (event) => {
      if (event.pointerType === 'mouse' || !event.isPrimary) return;
      start = { x: event.clientX, y: event.clientY };
    },
    { signal, passive: true },
  );

  scenes.root.addEventListener(
    'pointerup',
    (event) => {
      if (!start || !event.isPrimary) return;
      const dx = event.clientX - start.x;
      const dy = event.clientY - start.y;
      start = null;
      // Horizontal claro: supera el umbral y domina sobre el vertical.
      if (Math.abs(dx) < config.swipeThreshold || Math.abs(dx) < Math.abs(dy) * 1.2) return;
      dx < 0 ? scenes.next() : scenes.prev();
    },
    { signal, passive: true },
  );

  scenes.root.addEventListener('pointercancel', () => (start = null), { signal, passive: true });

  // --- Rueda (opcional) ------------------------------------------------------
  if (config.wheel) {
    let accumulated = 0;
    let resetTimer = 0;

    window.addEventListener(
      'wheel',
      (event) => {
        const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
        accumulated += delta;
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => (accumulated = 0), 200);

        if (scenes.locked || Math.abs(accumulated) < config.wheelThreshold) return;
        accumulated > 0 ? scenes.next() : scenes.prev();
        accumulated = 0;
      },
      { signal, passive: true },
    );
  }

  return () => controller.abort();
}
