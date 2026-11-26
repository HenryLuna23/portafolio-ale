// =============================================================================
// MANIFIESTO DE ESCENAS — orden y contenido de toda la landing.
//
// Cada escena es un frame de Figma (1400 × 790) exportado como imagen.
// `frame` es el nombre EXACTO del frame en Figma: de ahí sale el nombre del
// archivo (ver scripts/optimize-images.mjs → slugify). Si el frame aún no está
// exportado, la escena muestra un marcador con ese nombre.
//
// Orden en Figma: cada sección es una fila; los frames van de izquierda a derecha.
// =============================================================================

/**
 * @typedef {{ frame: string, node: string, title: string, alt?: string, file?: string }} Scene
 * @typedef {{ id: string, title: string, kind: 'intro'|'hub'|'chapter', number?: number, scenes: Scene[] }} Chapter
 */

/** @type {Chapter[]} */
export const CHAPTERS = [
  // La «Marca personal» (6 frames) ya no forma parte del recorrido: el sitio empieza en la Portada.
  {
    id: 'inicio',
    kind: 'hub',
    title: 'Inicio',
    scenes: [
      {
        frame: 'PORTADA',
        node: '142:196',
        title: 'Portafolio 2026',
        alt: 'Alejandra Martínez. Portafolio 2026. Diseñadora Estratégica.',
      },
      {
        frame: 'INDICE',
        node: '142:215',
        title: 'Índice',
        alt: 'Índice del portafolio con nueve capítulos.',
      },
    ],
  },
  chapter(1, 'TABOT: análisis y rediseño del chatbot en la banca', [
    ['INICIO - PROYECTO 1', '5:3'],
    // «CONTEXTO - PROYECTO 1» (91:48) no es una escena aparte: es la animación de
    // elevación (botella → estrella) que se reproduce al pasar de Inicio a Texto.
    ['TEXTO - PROYECTO 1', '87:59'],
    ['PROCESO - PROYECTO 1', '120:68'],
    ['FOTOGRAFÍAS - PROYECTO 1', '128:128'],
    ['RESULTADOS - PROYECTO 1', '136:173'],
    ['SEGUNDOS RESULTADOS - PROYECTO 1', '148:434'],
  ]),
  chapter(2, 'Drinkder', [
    ['INICIO - PROYECTO 2', '145:320'],
    ['TEXTO - PROYECTO 2', '145:341'],
    ['PROCESO - PROYECTO 2', '145:353'],
    ['FOTOGRAFÍAS - PROYECTO 2', '145:372'],
    ['FOTOGRAFÍAS 2 - PROYECTO 2', '233:185'],
    // «Resultado final» incluye el Resultado con damero (Figma 500:1174): en el prototipo
    // la escena pasa sola de una a otra después de que la niña aprieta el botón.
    ['RESULTADO FINAL - PROYECTO 2', '145:392'],
  ]),
  chapter(3, 'Barlleno Tickets', [
    ['INICIO - PROYECTO 3', '153:533'],
    ['TEXTO - PROYECTO 3', '153:541'],
    ['PROCESO - PROYECTO 3', '153:552'],
    ['ILUSTRACIONES - PROYECTO 3', '236:238'],
    ['RESULTADOS - PROYECTO 3', '153:575'],
    ['RESULTADOS EXTRAS - PROYECTO 3', '171:273'],
    // El primer plano del kiosco (Figma 556:1141, «CIERRE ILUSTRACIÓN») ya no es escena:
    // es la entrada del Inicio del capítulo 4 cuando se llega desde aquí (capitulo-4.js).
  ]),
  chapter(4, 'MIRA: Wanted Design NY', [
    ['INICIO - PROYECTO 4', '231:77'],
    ['TEXTO - PROYECTO 4', '231:86'],
    ['METODOLOGÍA - PROYECTO 4', '231:104'],
    ['PROCESO - PROYECTO 4', '240:304'],
    ['PROCESO PARTE 2 - PROYECTO 4', '240:344'],
    ['RESULTADOS - PROYECTO 4', '231:123'],
    ['RESULTADOS EXTRA - PROYECTO 4', '231:132'],
  ]),
  // Orden de capítulos del Figma y del prototipo (24/11/2026): 5 Wendy's, 6 ITD,
  // 7 Clínica, 8 Moodle, 9 Colecciones. Frames en el orden en que están en Figma (x).
  chapter(5, "Wendy's: Premium Brands", [
    ['INICIO - PROYECTO 5', '244:382'],
    ['TEXTO - PROYECTO 5', '244:398'],
    ['PROCESO - PROYECTO 5', '247:114'],
    ['METODOLOGÍA - PROYECTO 5', '244:429'],
    ['RESULTADOS - PROYECTO 5', '244:444'],
    ['ENTREGABLE 1 - PROYECTO 5', '244:453'],
    ['ENTREGABLE 2 - PROYECTO 5', '249:216'],
    ['ENTREGABLE 3 - PROYECTO 5', '249:223'],
    ['ENTREGABLE 4 - PROYECTO 5', '287:118'],
    ['ENTREGABLE 5 - PROYECTO 5', '287:138'],
    ['ENTREGABLE 6 - PROYECTO 5', '288:146'],
    ['ENTREGABLE 7 - PROYECTO 5', '292:157'],
    ['ENTREGABLE 8 - PROYECTO 5', '297:181'],
    ['ENTREGABLE 9 - PROYECTO 5', '297:192'],
    ['ENTREGABLE 10 - PROYECTO 5', '298:201'],
  ]),
  chapter(6, 'ITD Bootcamp: identidad de marca y estrategia', [
    ['INICIO - PROYECTO 6', '252:190'],
    ['TEXTO - PROYECTO 6', '252:114'],
    ['PROCESO TÉCNICO - PROYECTO 6', '252:167'],
    ['PROCESO - PROYECTO 6', '252:132'],
    ['RESULTADOS - PROYECTO 6', '252:151'],
    ['ENTREGABLE 1 - PROYECTO 6', '252:160'],
    ['ENTREGABLE 2 - PROYECTO 6', '309:176'],
    ['ENTREGABLE 3 - PROYECTO 6', '309:183'],
    ['RESULTADOS MAS - PROYECTO 6', '309:191'],
  ]),
  chapter(7, 'Clínica Parroquial Cristo Redentor', [
    ['INICIO - PROYECTO 7', '309:199'],
    ['TEXTO - PROYECTO 7', '309:215'],
    ['PROCESO - PROYECTO 7', '309:228'],
    ['PROCESO TÉCNICO - PROYECTO 7', '309:285'],
    ['ENTREGABLE 1 - PROYECTO 7', '324:195'],
    ['ENTREGABLE 2 - PROYECTO 7', '325:221'],
    // En Figma hay DOS frames llamados "ENTREGABLE 3 - PROYECTO 7" (325:257 y 326:274).
    ['ENTREGABLE 3 - PROYECTO 7', '325:257'],
    ['ENTREGABLE 3B - PROYECTO 7', '326:274'],
    ['ENTREGABLE 4 - PROYECTO 7', '334:178'],
  ]),
  chapter(8, 'Rediseño de Moodle', [
    ['INICIO - PROYECTO 8', '309:321'],
    ['TEXTO - PROYECTO 8', '309:337'],
    ['PROCESO - PROYECTO 8', '336:199'],
    ['RESULTADOS - PROYECTO 8', '339:229'],
    ['EVIDENCIA - PROYECTO 8', '357:204'],
    ['RESULTADOS EXTRA - PROYECTO 8', '359:1080'],
  ]),
  chapter(9, 'Diseños y colecciones para perfiles específicos', [
    ['INICIO - PROYECTO 9', '309:443'],
    ['TEXTO - PROYECTO 9', '309:459'],
    ['PROCESO - PROYECTO 9', '309:472'],
    ['RESULTADO 1 - PROYECTO 9', '309:494'],
    ['ENTREGABLE 1 - PROYECTO 9', '362:2636'],
    ['RESULTADO 2 - PROYECTO 9', '309:509'],
    ['ENTREGABLE 2 - PROYECTO 9', '309:514'],
    ['RESULTADO 3 - PROYECTO 9', '309:519'],
    ['ENTREGABLE 3 - PROYECTO 9', '309:524'],
  ]),
  // Cierre (Figma sección FINAL): después del capítulo 9; → en la última vuelve al índice.
  {
    id: 'cierre',
    kind: 'outro',
    title: 'Cierre',
    scenes: [
      {
        frame: 'CIERRE 1',
        node: '505:1324',
        title: 'Cierre: no son solo proyectos',
        alt: 'No son solo proyectos… son ideas y lecciones que llenan tu cielo de estrellas.',
      },
      {
        frame: 'CIERRE 2',
        node: '505:1398',
        title: 'Cierre: y colorín colorado',
        alt: 'Y colorín colorado, al final de este portafolio has llegado. Escribamos tu historia.',
      },
    ],
  },
];

/** Zonas clicables del índice, en % del frame de 1400 × 790 (medidas sobre el export). */
export const INDEX_HOTSPOTS = [
  { chapter: 1, x: 3.2, y: 38.5, w: 18.5, h: 21.5 },
  { chapter: 2, x: 23.4, y: 38.5, w: 17.5, h: 21.5 },
  { chapter: 3, x: 42.5, y: 38.5, w: 17.5, h: 21.5 },
  { chapter: 4, x: 60.1, y: 38.5, w: 17.5, h: 21.5 },
  { chapter: 5, x: 3.2, y: 62.5, w: 18.5, h: 19 },
  { chapter: 6, x: 23.4, y: 62.5, w: 17.5, h: 19 },
  { chapter: 7, x: 42.5, y: 62.5, w: 17.5, h: 19 },
  { chapter: 8, x: 60.1, y: 62.5, w: 17.5, h: 19 },
  { chapter: 9, x: 77.8, y: 62.5, w: 20.5, h: 19 },
];

/** Atajo para los capítulos de proyecto (todos siguen el mismo patrón). */
function chapter(number, title, frames) {
  return {
    id: `capitulo-${number}`,
    kind: 'chapter',
    number,
    title,
    scenes: frames.map(([frame, node]) => {
      const part = frame.split(' - ')[0].toLowerCase();
      return {
        frame,
        node,
        title: `${title}: ${part.charAt(0).toUpperCase()}${part.slice(1)}`,
        alt: `Capítulo ${number}, ${title}. ${part.charAt(0).toUpperCase()}${part.slice(1)}.`,
      };
    }),
  };
}
