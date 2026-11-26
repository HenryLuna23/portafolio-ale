/**
 * Opciones de navegación. Las marcadas "a confirmar" dependen de la sección 12 del CLAUDE.md.
 */
export const CONFIG = Object.freeze({
  /** Al llegar a la última escena, ¿vuelve a la primera? (a confirmar) */
  loop: false,
  /** Navegar con la rueda del mouse / trackpad (a confirmar) */
  wheel: false,
  /** Flechas arriba/abajo y Re Pág/Av Pág también navegan (a confirmar) */
  verticalArrows: false,
  /** Teclas Inicio y Fin saltan a la primera y la última escena */
  homeEnd: false,
  /** Distancia mínima (px) de un swipe horizontal */
  swipeThreshold: 50,
  /** Acumulado mínimo de la rueda para cambiar de escena */
  wheelThreshold: 60,
  /** Prefijo del hash: #escena-1, #escena-2… */
  hashPrefix: 'escena-',
});
