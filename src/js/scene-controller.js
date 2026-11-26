import { qsa, cssTime, prefersReducedMotion, preloadScene } from './utils.js';

const STATE = Object.freeze({
  active: 'is-active',
  prev: 'is-prev',
  next: 'is-next',
  instant: 'is-instant',
});

/**
 * SceneController
 * Mantiene el índice actual y cambia de escena SOLO aplicando estado:
 *   · clases is-active / is-prev / is-next en cada <section data-scene>
 *   · <html data-direction="forward|backward">
 *   · <html data-scene="slug-actual" data-from="slug-anterior">: permite
 *     coreografías entre dos escenas concretas (p. ej. la botella que se
 *     convierte en estrella entre Inicio y Texto del capítulo 1).
 *   · inert + aria-hidden en las escenas inactivas
 *   · hash de la URL (#escena-N)
 * El movimiento lo resuelve el CSS (components/_scene.scss y scenes/*).
 *
 * Eventos (EventTarget):
 *   "change" → detail: { index, previous, direction, scene, total }
 *
 * @example
 *   const scenes = new SceneController(qs('[data-scenes]'), CONFIG);
 *   scenes.addEventListener('change', (e) => console.log(e.detail.index));
 *   scenes.init();
 */
export class SceneController extends EventTarget {
  /**
   * @param {HTMLElement} root contenedor de las escenas
   * @param {{ loop?: boolean, hashPrefix?: string, route?: Route }} options
   *
   * `route` permite reglas propias (por ejemplo, volver al índice al terminar un
   * capítulo). Cada función recibe el índice actual y devuelve el destino, o
   * null para usar el comportamiento lineal por defecto.
   * @typedef {{ next?: (i: number) => ({ index: number, direction?: 'forward'|'backward' } | null),
   *             prev?: (i: number) => ({ index: number, direction?: 'forward'|'backward' } | null) }} Route
   */
  constructor(root, { loop = false, hashPrefix = 'escena-', route = {} } = {}) {
    super();
    this.route = route;
    this.root = root;
    this.scenes = qsa('[data-scene]', root);
    this.loop = loop;
    this.hashPrefix = hashPrefix;
    this.index = -1;
    this.locked = false;
    this._unlockTimer = 0;
    this._pendingIndex = null;
    this._onHashChange = this._onHashChange.bind(this);
  }

  get total() {
    return this.scenes.length;
  }

  get current() {
    return this.scenes[this.index];
  }

  get isFirst() {
    return this.index === 0;
  }

  get isLast() {
    return this.index === this.total - 1;
  }

  init() {
    if (!this.total) return this;

    this.scenes.forEach((scene, i) => {
      scene.id ||= `${this.hashPrefix}${i + 1}`;
      scene.setAttribute('aria-roledescription', 'escena');
      // Índice de cada elemento animable para el stagger (--i en CSS).
      qsa('[data-anim]', scene).forEach((el, n) => el.style.setProperty('--i', n));
    });

    const start = this._indexFromHash() ?? 0;
    this._apply(start, 'forward', { instant: true });
    window.addEventListener('hashchange', this._onHashChange);
    return this;
  }

  destroy() {
    window.removeEventListener('hashchange', this._onHashChange);
    clearTimeout(this._unlockTimer);
  }

  /** Escena desde la que se cuenta la próxima flecha: la que ya está en espera, si hay. */
  get _base() {
    return this._pendingIndex ?? this.index;
  }

  next() {
    const i = this._base;
    const custom = this.route.next?.(i);
    if (custom) return this.goTo(custom.index, custom.direction ?? 'forward');
    if (i === this.total - 1 && !this.loop) return false;
    return this.goTo((i + 1) % this.total, 'forward');
  }

  prev() {
    const i = this._base;
    const custom = this.route.prev?.(i);
    if (custom) return this.goTo(custom.index, custom.direction ?? 'backward');
    if (i === 0 && !this.loop) return false;
    return this.goTo((i - 1 + this.total) % this.total, 'backward');
  }

  first() {
    return this.goTo(0);
  }

  last() {
    return this.goTo(this.total - 1);
  }

  /**
   * Va a una escena. Devuelve false si está bloqueado o el índice no es válido.
   * @param {number} target índice (base 0)
   * @param {'forward'|'backward'} [direction] se infiere si no se pasa
   */
  goTo(target, direction) {
    if (!Number.isInteger(target) || target < 0 || target >= this.total) return false;
    // Durante una transición, el último pedido queda en espera y se atiende al
    // terminar (antes se perdía y la navegación se sentía «trabada»).
    if (this.locked) {
      // Volver a la escena actual anula lo que estaba en espera.
      this._pendingIndex = target !== this.index ? target : null;
      return false;
    }
    if (target === this.index) return false;

    this._apply(target, direction ?? (target > this.index ? 'forward' : 'backward'));
    return true;
  }

  // ---------------------------------------------------------------------------

  _apply(target, direction, { instant = false } = {}) {
    const previous = this.index;
    const incoming = this.scenes[target];
    const outgoing = this.scenes[previous];
    const html = document.documentElement;

    html.dataset.direction = direction;
    // Estado global ANTES de calcular el bloqueo: el CSS puede alargar la
    // transición (--hold) según de qué escena se viene.
    html.dataset.scene = incoming.dataset.slug ?? incoming.id;
    html.dataset.from = instant || !outgoing ? '' : (outgoing.dataset.slug ?? outgoing.id);

    // Escenas ya vistas: algunas animaciones ocurren solo la primera vez
    // (la niña enciende el farol, la botella se convierte en estrella).
    // CSS: .scene.is-visited  ·  html[data-visited~="slug"]
    if (!instant && outgoing) {
      outgoing.classList.add('is-visited');
      const slug = outgoing.dataset.slug ?? outgoing.id;
      const visited = new Set((html.dataset.visited ?? '').split(' ').filter(Boolean));
      visited.add(slug);
      html.dataset.visited = [...visited].join(' ');
    }

    // Al dar la vuelta (loop) o saltar, la escena destino puede estar del lado
    // contrario: se reubica sin transición para que entre desde el lado correcto.
    const expectedSide = direction === 'forward' ? STATE.next : STATE.prev;
    if (!instant && !incoming.classList.contains(expectedSide)) {
      this._withoutTransition([incoming], () => {
        incoming.classList.remove(STATE.prev, STATE.next);
        incoming.classList.add(expectedSide);
      });
    }

    const update = () => {
      this.scenes.forEach((scene, i) => {
        const isActive = i === target;
        scene.classList.toggle(STATE.active, isActive);
        scene.classList.toggle(STATE.prev, i < target);
        scene.classList.toggle(STATE.next, i > target);
        scene.inert = !isActive;
        scene.setAttribute('aria-hidden', String(!isActive));
      });
    };

    if (instant) this._withoutTransition(this.scenes, update);
    else update();

    // En móvil el contenido se desplaza: cada escena entra desde arriba.
    incoming.querySelectorAll('.frame--html').forEach((frame) => frame.scrollTo(0, 0));

    this.index = target;
    this._writeHash();
    this._lock(instant ? 0 : this._transitionTime(incoming));

    // Precarga de las vecinas (la siguiente es la más probable).
    preloadScene(this.scenes[target + 1]);
    preloadScene(this.scenes[target - 1]);
    preloadScene(incoming);

    this.dispatchEvent(
      new CustomEvent('change', {
        detail: { index: target, previous, direction, scene: incoming, total: this.total },
      }),
    );
  }

  /** Aplica cambios sin transición y fuerza el reflow antes de reactivarlas. */
  _withoutTransition(elements, fn) {
    elements.forEach((el) => el.classList.add(STATE.instant));
    fn();
    void this.root.offsetWidth; // reflow
    elements.forEach((el) => el.classList.remove(STATE.instant));
  }

  /** Duración real del cambio, leída de los tokens CSS (y de --hold de la escena). */
  _transitionTime(scene) {
    if (prefersReducedMotion()) return cssTime('--dur-fade');
    // Se libera cuando lo principal ya entró (no espera a todo el escalonado):
    // si se avanza antes, las transiciones CSS se revierten con suavidad.
    const hold = cssTime('--hold', scene);
    const enter = cssTime('--enter-delay') + hold + cssTime('--dur-element') * 0.6;
    return Math.max(cssTime('--dur-scene'), enter);
  }

  _lock(ms) {
    clearTimeout(this._unlockTimer);
    this.locked = ms > 0;
    if (!this.locked) return;
    this._unlockTimer = setTimeout(() => {
      this.locked = false;
      // Si el hash cambió durante la transición, se atiende ahora.
      if (this._pendingIndex !== null) {
        const pending = this._pendingIndex;
        this._pendingIndex = null;
        this.goTo(pending);
      }
    }, ms);
  }

  _indexFromHash() {
    const match = window.location.hash.match(new RegExp(`^#${this.hashPrefix}(\\d+)$`));
    if (!match) return null;
    const i = Number(match[1]) - 1;
    return i >= 0 && i < this.total ? i : null;
  }

  _writeHash() {
    const hash = `#${this.hashPrefix}${this.index + 1}`;
    // replaceState: compartir/recargar funciona sin llenar el historial con cada escena.
    if (window.location.hash !== hash) history.replaceState(null, '', hash);
  }

  _onHashChange() {
    const i = this._indexFromHash();
    if (i === null || i === this.index) return;
    if (this.locked) this._pendingIndex = i;
    else this.goTo(i);
  }
}
