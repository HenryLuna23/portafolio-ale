# Guía para maquetar un capítulo en HTML (capítulos 4 a 9 y cierre)

Proyecto: `D:\Ale Project\portafolio-2026\portafolio-2026` (Vite + JS vanilla + SCSS). Todo en español.

## Antes de escribir
1. Lee `CLAUDE.md` completo (sobre todo «Decisiones de la fase 4» y «fase 5» y la revisión del 24/11).
2. Lee como referencia de cómo se hace: `src/js/templates/helpers.js`, `src/js/templates/capitulo-2.js`,
   `src/js/templates/capitulo-3.js`, `src/scss/scenes/_arena.scss`, `_capitulo-2.scss`, `_capitulo-3.scss`,
   `src/scss/components/_html-frame.scss`. Reutiliza sus clases (`.fx`, `.deco`, `.block-text`, `.tx-h2`,
   `.tx-body`, `.tx-justify`, `.paso`, `.tx-num`, `.tx-h3`, `.ink`, `.tx-cream`, `.ucd-fx`, `.lamina`,
   `.caption-fig`, `.fx-radius`, `.fx-radius-lg`, `.inicio-num-img`, `.inicio-sub`, `.inicio-team`, `.team`,
   `.breadcrumb-fx`, `.sombra`, `.arena`) y helpers (`pos`, `photo`, `deco`, `fadeWave`, `breadcrumb`, `arena`,
   `sombra`, `lamina`).

## Qué archivos puedes tocar
- SOLO tu plantilla (`src/js/templates/capitulo-N.js` o `cierre.js`) y tu estilo (`src/scss/scenes/_capitulo-N.scss`
  o `_cierre.scss`). Ya están creados, registrados en `templates/index.js` y cargados en `main.scss`.
- Exporta un objeto `CAPITULO_N = { 'slug-de-escena': plantilla, … }` (o `CIERRE`). Los slugs salen del nombre
  de frame en `src/js/scenes-data.js` (minúsculas, sin tildes, guiones: `ENTREGABLE 3B - PROYECTO 7` →
  `entregable-3b-proyecto-7`). Haz una plantilla para CADA escena de tu capítulo.
- NO edites archivos compartidos (helpers, _arena, _html-frame, scenes-data, main, index). Si necesitas un helper,
  defínelo dentro de tu archivo. Prefija tus clases y keyframes nuevos con `cN-` (p. ej. `c4-`) para no chocar.
- No arranques servidores ni uses el navegador (lo verifica quien coordina). Para comprobar que compila:
  `npx vite build --outDir "<tu carpeta temporal>/dist-cN" --emptyOutDir` (nunca el `dist/` del proyecto).

## Fuentes de verdad
- **Estructura del Figma**: `docs/figma-estructura.xml` (todo el archivo). Busca tu sección (`<section name="PROYECTO N">`).
  Cada frame mide 1400 × 790; x/y de los hijos son relativos a su padre (suma los de los frames contenedores).
  El atributo `name` de los `<text>` ES el texto real: cópialo tal cual (corrige solo erratas obvias y avísalo).
  Los componentes reutilizables (OLEAJE, OLEAJE PLANO, JUMPING STARS, CAMINANDO, ASOMO, FILA DE ESTRELLAS,
  ESTRELLA DECAIDA, Frame 114…) están en la sección `UI`.
- **Assets**: `src/assets/images/capitulo-N/*.webp` (ya convertidos desde los PNG que exportó Alejandra; mismo nombre
  en minúsculas con guiones: `Group5 MIRA™ - 05192026 1.png` → `group5-mira-05192026-1.webp`). Los PNG originales
  están al lado: puedes abrirlos (Read) para ver qué son. Importa SIEMPRE el `.webp`.
  - Varios PNG son bloques de TEXTO exportados como imagen (`descripcion*.webp`, `el-reto*.webp`, `usuario.webp`,
    `frame-N.webp`, `proyecto-grupal.webp`, títulos…). NO los uses como texto: el texto va real (del XML). Ábrelos
    solo para ver colores, pesos y cortes de línea.
  - El número gigante del Inicio (p. ej. `4.webp`) sí se usa como imagen (la fuente Ragick no está), como en el cap. 3
    (`.inicio-num-img` + texto accesible). El título del proyecto va como texto real (`.tx-display`), igual que caps. 1–3.
  - Si una capa del Figma no tiene export, usa `placeholder()` y anótalo.
- **Mar (instancias OLEAJE)**: usa `fadeWave` con `oleaje-1/2/3.webp` de `assets/images/capitulo-1/` en las mismas y del
  Figma (normalmente 637 y 738), orden atrás `[oleaje1, oleaje3, oleaje2]`, delante `[oleaje3, oleaje2, oleaje1]`
  (ciclo de 1.2 s, ya definido en CSS). Si el video muestra otra cosa, sigue el video.
- **Video del prototipo** (referencia de movimiento): `C:\Users\Chele\Videos\Captures\PORTAFOLIO 2026 - Google Chrome 2026-11-24 20-56-54.mp4`
  (1920×1032, 20.9 fps). El frame de diseño está en `crop=1400:790:260:164` → 1 px del video recortado = 1 px del Figma.
  ffmpeg: `C:/Users/Chele/AppData/Local/Temp/claude/024f64849f0485c4/bad9d138-70da-4def-98ee-449a8f8dae98/scratchpad/venv/Lib/site-packages/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe`
  Ejemplos (salida a TU carpeta temporal):
  - tira a 8 fps: `ffmpeg -ss 80 -t 3 -i VIDEO -vf "fps=8,crop=1400:790:260:164,scale=350:-1,tile=6x4" -frames:v 1 tira.jpg`
  - cuadro completo: `ffmpeg -ss 81.5 -i VIDEO -frames:v 1 -vf "crop=1400:790:260:164" cuadro.png`
  - todos los cuadros de una zona: quita `fps=8` y recorta solo esa zona.
  Revisa cada escena y cada transición CUADRO A CUADRO. Copia solo lo que se mueve en el video.

## Cómo se mueve (reglas ya decididas)
- Cambio de escena = fundido cruzado puro (Dissolve de Figma ~300 ms). Ya está hecho en `_arena.scss` para todos los
  capítulos: no agregues desplazamientos ni rebotes de entrada. Usa `data-anim="fade"` o `data-anim` (ambos funden).
- Si un elemento está en dos escenas seguidas y en el video se DESPLAZA/ESCALA de una a otra (Smart Animate), haz
  que en la escena nueva arranque donde estaba en la anterior: keyframes `from { translate; scale }` con el selector
  `html[data-scene='slug-nuevo'][data-from='slug-anterior'] .tu-elemento > img` (mira el kiosco en `_capitulo-3.scss`).
  Si está igual en las dos escenas y no se mueve, que no parpadee (mira `.dz-celular` en `_capitulo-2.scss`).
- Movimientos continuos (bucles) con las propiedades `translate`, `rotate`, `scale` (no `transform`) sobre el `<img>`
  dentro del `.deco`. Mide en el video amplitud y ritmo. Si cambia entre variantes con fundido, replica con opacidad.
- Pausa de bucles fuera de la escena activa y `prefers-reduced-motion` ya están en `_arena.scss` (para clases
  dentro de `.art`, `.lamina` y `.fx > img`).

## Responsive (obligatorio)
- Modo frame (≥ 900 px apaisado) = igual al Figma. Modo flujo (móvil/vertical): textos apilados y legibles, imágenes
  ≤ ~50 % del alto, el arte (`.art`) es una franja abajo; elige `--art-c` por escena para centrar lo importante.
- El texto azul oscuro sobre arena (`.ink`) ya cambia a claro en móvil. Revisa que nada quede ilegible o encimado
  en flujo: oculta en móvil (`.only-frame`) decoraciones que estorben y deja el contenido.
- Fotos/capturas con `photo()` (alt descriptivo en español). Galerías: agrupa en `figure` como en cap. 1/2.

## Entrega
Al terminar, responde con: escenas hechas (slug → qué tiene), animaciones con el segundo del video donde se ven,
todo lo provisional o dudoso, y cualquier errata corregida. Comprueba que el build compila antes de terminar.
