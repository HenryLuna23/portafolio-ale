// Registro de escenas maquetadas en HTML: slug de la escena → plantilla.
// El slug sale del nombre del frame de Figma (ver render-scenes.js → slugify).
// Para pasar otra escena de imagen a HTML, agrega su plantilla aquí.
import indice from './indice.js';
import portada from './portada.js';
import { CAPITULO_1 } from './capitulo-1.js';
import { CAPITULO_2 } from './capitulo-2.js';
import { CAPITULO_3 } from './capitulo-3.js';
import { CAPITULO_4 } from './capitulo-4.js';
import { CAPITULO_5 } from './capitulo-5.js';
import { CAPITULO_6 } from './capitulo-6.js';
import { CAPITULO_7 } from './capitulo-7.js';
import { CAPITULO_8 } from './capitulo-8.js';
import { CAPITULO_9 } from './capitulo-9.js';
import { CIERRE } from './cierre.js';

export const TEMPLATES = {
  portada,
  indice,
  ...CAPITULO_1,
  ...CAPITULO_2,
  ...CAPITULO_3,
  ...CAPITULO_4,
  ...CAPITULO_5,
  ...CAPITULO_6,
  ...CAPITULO_7,
  ...CAPITULO_8,
  ...CAPITULO_9,
  ...CIERRE,
};
