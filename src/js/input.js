import { isEditable } from './utils.js';

/**
 * Conecta teclado (computadora), deslizar (celulares y tablets) y (opcional) rueda con el SceneController.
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

  // --- Deslizar a la izquierda / derecha (celulares y tablets) ---------------------
  // Eventos táctiles (no de puntero): siguen llegando aunque el texto de la escena se
  // desplace en vertical, así un gesto un poco diagonal no se pierde.
  //   · dedo hacia la izquierda → escena siguiente · hacia la derecha → anterior
  //   · cuenta si recorre al menos `swipeThreshold` px, domina sobre el vertical y dura
  //     menos de 0.8 s (un arrastre lento para leer no cambia de escena).
  let start = null;

  scenes.root.addEventListener(
    'touchstart',
    (event) => {
      if (event.touches.length !== 1) {
        start = null;
        return;
      }
      const t = event.touches[0];
      start = { x: t.clientX, y: t.clientY, time: performance.now() };
    },
    { signal, passive: true },
  );

  scenes.root.addEventListener(
    'touchend',
    (event) => {
      if (!start || event.changedTouches.length !== 1) return;
      const t = event.changedTouches[0];
      const dx = t.clientX - start.x;
      const dy = t.clientY - start.y;
      const quick = performance.now() - start.time < 800;
      start = null;
      if (!quick || Math.abs(dx) < config.swipeThreshold || Math.abs(dx) < Math.abs(dy) * 1.2) return;
      dx < 0 ? scenes.next() : scenes.prev();
    },
    { signal, passive: true },
  );

  scenes.root.addEventListener('touchcancel', () => (start = null), { signal, passive: true });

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
