// Fuentes auto-hospedadas (Poppins 400, 700 y 800, solo latín)
import '@fontsource/poppins/latin-400.css';
import '@fontsource/poppins/latin-700.css';
import '@fontsource/poppins/latin-800.css';
import '../scss/main.scss';

import { CONFIG } from './config.js';
import { SceneController } from './scene-controller.js';
import { bindInput } from './input.js';
import { renderScenes } from './render-scenes.js';
import { createChapterRoute } from './chapter-route.js';
import { capitulo1Props } from './templates/capitulo-1.js';
import { initSangrado } from './sangrado.js';
import { qs } from './utils.js';

document.documentElement.classList.replace('no-js', 'js');

const root = qs('[data-scenes]');
const list = renderScenes(root);
// Capa persistente del capítulo 1 (estrella y elevación): vive fuera de las
// escenas para poder viajar de una a otra sin cortarse.
root.insertAdjacentHTML('afterend', capitulo1Props());
// Arena, mar y fondos de ancho completo llegan hasta los bordes en pantallas anchas.
initSangrado(root);

const route = createChapterRoute(list);
const scenes = new SceneController(root, { ...CONFIG, route });

// --- Interfaz: aria-live (la navegación es solo con las flechas del teclado) ---
const ui = {
  live: qs('[data-live]'),
};

function updateUI({ detail }) {
  const { scene } = detail;

  document.documentElement.dataset.chapter = scene.dataset.chapter;

  if (ui.live && detail.previous !== -1) ui.live.textContent = scene.dataset.title ?? '';
}

scenes.addEventListener('change', updateUI);
scenes.init();
bindInput(scenes, CONFIG);

// Acceso desde la consola durante el desarrollo.
if (import.meta.env.DEV) window.__scenes = scenes;
