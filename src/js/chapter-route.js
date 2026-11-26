// =============================================================================
// Reglas de navegación por capítulos (decididas con Alejandra el 13/11/2026):
//
//   Portada → Índice → Capítulo 1 → … → Capítulo 9
//
//   · → avanza siempre una escena. Del índice pasa al capítulo 1, y al terminar
//     un capítulo sigue con el siguiente (del 8 al 9, etc.).
//   · En el índice se puede saltar directo a cualquier capítulo.
//   · ← retrocede SIEMPRE una escena (pedido de Alejandra, 26/11/2026: antes, en la
//     primera escena de un capítulo volvía al índice y parecía que «se reiniciaba»).
//   · Al terminar la última escena del capítulo 9, → vuelve al índice.
//   · En la primera escena de todas, ← no hace nada.
// =============================================================================

/**
 * @param {{ chapter: { kind: string, id: string } }[]} list escenas en orden (flatScenes)
 * @returns {import('./scene-controller.js').Route & { indexScene: number }}
 */
export function createChapterRoute(list) {
  const indexScene = list.findIndex(({ chapter, scene }) => chapter.kind === 'hub' && scene.frame === 'INDICE');
  const last = list.length - 1;

  return {
    indexScene,
    next: (i) => (i === last && indexScene >= 0 ? { index: indexScene, direction: 'forward' } : null),
  };
}
