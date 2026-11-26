# CLAUDE.md — Portafolio 2026 (landing interactiva por escenas)

> Documento de arranque. Léelo completo antes de escribir código.
> Al final está la sección **Decisiones técnicas tomadas**, que manda sobre el brief cuando lo concreta.

---

## 1. Objetivo

Crear una landing page informativa de una sola vista, sin backend ni base de datos. El contenido se presenta en **escenas** (secciones a pantalla completa). La persona navega entre escenas con las flechas izquierda y derecha del teclado. Al cambiar de escena, los elementos de la actual salen hacia atrás o adelante y los de la nueva entran con animación.

El diseño y los assets vienen de Figma. Los assets finales serán entregados por el cliente.

## 2. Stack técnico

| Pieza     | Decisión |
|-----------|----------|
| Markup    | HTML5 semántico |
| Estilos   | SCSS (variables, mixins, animaciones propias) + Tailwind CSS (utilidades y responsive) |
| Lógica    | JavaScript vanilla (ES modules), sin frameworks |
| Build     | Vite (servidor de desarrollo, compilación de SCSS y Tailwind, build de producción) |
| Animación | CSS (transitions y keyframes) primero. Solo agregar una librería como GSAP si una animación de Figma no se puede lograr bien con CSS, y **avisar antes de instalarla** |

**Reparto entre Tailwind y SCSS:** Tailwind para layout, espaciados, tipografía y breakpoints. SCSS para tokens del diseño (colores, fuentes), animaciones complejas y estilos específicos de cada escena. No duplicar lo que ya resuelve una utilidad de Tailwind.

## 3. Fuente de diseño

- Archivo de Figma: https://www.figma.com/design/ffg7dArKlSEWVA6zBnkjYS/PORTAFOLIO-2026?node-id=0-1
- Conexión mediante el MCP de Figma. Leer **un frame a la vez** (copiar el link de cada frame) para mayor precisión.
- Antes de programar: extraer colores, tipografías, espaciados y radios del Figma y convertirlos en tokens (variables SCSS y tailwind.config).
- Si algo del Figma es ambiguo, **preguntar en lugar de inventar**.

## 4. Comportamiento de navegación

### 4.1 Modelo de escenas
- Cada escena es un `<section data-scene>` que ocupa el 100% del viewport.
- Solo una escena está activa a la vez. Las demás están fuera de vista (anteriores a la izquierda o atrás, siguientes a la derecha o adelante).
- Un módulo `SceneController` en JS mantiene el índice actual, cambia de escena y aplica clases de estado: `is-active`, `is-prev`, `is-next`.
- Las animaciones se controlan por clases CSS. **El JS no anima directamente, solo cambia el estado.**

### 4.2 Controles

| Entrada | Acción |
|---|---|
| Flecha derecha | Escena siguiente |
| Flecha izquierda | Escena anterior |
| Botones en pantalla (flechas) | Igual que el teclado, visibles en móvil y escritorio |
| Swipe horizontal (táctil) | Siguiente o anterior |
| Indicadores (puntos o barra de progreso) | Muestran la escena actual y permiten saltar a otra |

Opcionales a confirmar: rueda del mouse, flechas arriba y abajo, teclas Inicio y Fin.

### 4.3 Reglas importantes
- Bloquear la navegación mientras una transición está en curso (evitar saltos si se pulsa rápido).
- En la primera escena la flecha izquierda no hace nada, y en la última la derecha tampoco (o da la vuelta, a definir).
- Sincronizar la escena con el hash de la URL (`#escena-2`) para poder compartir y recargar en el mismo punto.
- Precargar los assets de la escena siguiente.

## 5. Animaciones
- Cada escena define su entrada y su salida. Entre escenas, los elementos se mueven en direcciones opuestas según se avance o retroceda.
- Usar solo `transform` y `opacity` para mantener 60 fps. Evitar animar `width`, `height`, `top` o `left`.
- Usar stagger (retraso escalonado) para los elementos internos de cada escena.
- Respetar `prefers-reduced-motion`: con esa preferencia activa, reemplazar movimientos por fundidos simples.
- Las duraciones y curvas de easing salen del Figma. Si no están definidas, proponer valores y centralizarlos como variables SCSS.

### Tabla de animaciones (completar con el Figma)

| Escena | Elemento | Entrada | Salida | Duración | Notas |
|---|---|---|---|---|---|
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |

> Las animaciones de prototipo de Figma (Smart Animate) no siempre llegan por MCP. Descríbelas aquí o adjunta capturas o video de referencia.

## 6. Responsive
- Enfoque mobile first con los breakpoints de Tailwind (`sm`, `md`, `lg`, `xl`).
- En móvil: navegación por swipe y botones, sin depender del teclado.
- En pantallas muy anchas: limitar el ancho del contenido para que no se vea estirado.
- Usar `100dvh` en lugar de `100vh`.
- Probar a 360, 390, 768, 1024, 1440 y 1920 px de ancho.

## 7. Assets
- Los assets serán entregados por el cliente. Guardarlos en `src/assets/` y **no inventar reemplazos**.
- Mientras tanto, usar marcadores de posición con las proporciones correctas.
- Nombres en minúsculas y con guiones (`hero-fondo.webp`).
- Preferir SVG para íconos y logos, y WebP o AVIF para imágenes. Agregar `width`, `height` y `alt`.

## 8. Estructura de carpetas

```
/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/                 (favicon, og-image)
├── docs/
│   └── fase-1-figma.md     (resumen de escenas, tokens, assets y animaciones)
├── src/
│   ├── assets/
│   │   ├── images/
│   │   ├── icons/
│   │   └── fonts/
│   ├── scss/
│   │   ├── abstracts/   (tokens, funciones, mixins)
│   │   ├── base/        (fuentes, raíz, tipografía)
│   │   ├── components/  (escena, botones, indicadores, oleaje)
│   │   ├── scenes/      (un archivo por escena o tipo de escena)
│   │   └── main.scss
│   └── js/
│       ├── main.js
│       ├── config.js
│       ├── scene-controller.js
│       ├── input.js      (teclado, swipe, botones)
│       └── utils.js
└── CLAUDE.md
```

## 9. Accesibilidad y calidad
- HTML semántico, un solo `<h1>`, jerarquía de títulos correcta.
- Navegación por teclado funcional y foco visible.
- Anunciar el cambio de escena a lectores de pantalla (`aria-live`) y marcar las escenas inactivas con `inert` (y `aria-hidden`).
- Contraste de color suficiente.
- Meta tags básicos: título, descripción, Open Graph y favicon.

## 10. Plan de trabajo

| Fase | Entregable |
|---|---|
| 1. Lectura del Figma | Resumen de escenas, tokens y lista de assets y animaciones |
| 2. Base del proyecto | Vite, Tailwind, SCSS y estructura de carpetas funcionando |
| 3. Motor de escenas | SceneController, teclado, botones, swipe, hash e indicadores con escenas vacías |
| 4. Escenas | Maquetación fiel al Figma, una escena por vez, responsive incluido |
| 5. Animaciones | Entradas y salidas, stagger y movimiento reducido |
| 6. Pulido | Rendimiento, accesibilidad y revisión final contra el Figma |

**Uso de agentes:** una vez hecha la fase 3, se pueden repartir las escenas entre subagentes en paralelo (uno por escena o grupo de escenas), cada uno respetando los tokens y el SceneController. Un agente final revisa la consistencia.

## 11. Criterios de aceptación
- [ ] Las flechas izquierda y derecha cambian de escena sin errores, incluso pulsando rápido.
- [ ] Funciona con swipe y botones en móvil.
- [ ] Cada escena coincide visualmente con el Figma.
- [ ] Las animaciones de entrada y salida van en ambas direcciones.
- [ ] Se ve bien de 360 px a 1920 px.
- [ ] Funciona con `prefers-reduced-motion`.
- [ ] Recargar con `#escena-N` abre esa escena.
- [ ] Puntaje Lighthouse alto en rendimiento y accesibilidad.

## 12. Datos pendientes
- [x] Link del Figma
- [x] Nombre del proyecto y marca → Portafolio 2026, Alejandra Martínez, Diseñadora Estratégica
- [ ] Cantidad de escenas (ver `docs/fase-1-figma.md`: hay ~75 frames)
- [x] Idioma del contenido → español (según el Figma; confirmar si habrá inglés)
- [ ] ¿La navegación da la vuelta al llegar a la última escena?
- [ ] ¿Rueda del mouse activa o no?
- [ ] ¿Dónde se publicará? (Netlify, Vercel, GitHub Pages, hosting propio)
- [ ] Fecha de entrega de los assets

---

## Decisiones técnicas tomadas (fase 2)

### Fuente única de tokens
- Los tokens viven **solo** en `src/scss/abstracts/_tokens.scss`.
- `base/_root.scss` los publica como **CSS custom properties** (`--c-navy`, `--fs-h2`, `--dur-scene`…).
- `tailwind.config.js` **no repite valores**: apunta a esas variables (`rgb(var(--c-navy) / <alpha-value>)`), así funcionan los modificadores de opacidad (`bg-navy/50`).
- Cambiar un color o tamaño = editar un solo archivo SCSS.

### Escalado
- El Figma está dibujado en frames de **1400 × 790** (≈16:9).
- Tipografía fluida con `clamp()`: el valor máximo es el del Figma a 1400 px, el mínimo es legible a 360 px.
- El contenido se limita a `max-width: var(--stage-max)` (1400 px) y se centra en pantallas anchas; los fondos sí ocupan todo el ancho.

### Motor de escenas
- `SceneController` solo cambia estado: clases `is-active | is-prev | is-next`, `data-direction="forward|backward"` en `<html>`, `inert` + `aria-hidden`, hash y aria-live.
- El bloqueo dura `--dur-scene + stagger máximo`, leído del CSS (una sola fuente).
- Los elementos animables de una escena llevan `data-anim`; el JS les asigna `--i` (su índice) para el stagger. El CSS hace todo lo demás.
- Opciones configurables en `src/js/config.js` (`loop`, `wheel`, `verticalArrows`, `homeEnd`).

### Convenciones
- Clases de estado: `is-*`. Atributos de enganche JS: `data-*` (nunca clases de estilo).
- Escenas: `<section class="scene" data-scene data-title="…" id="escena-N">`.
- SCSS con `@use`/`@forward` (nada de `@import`).
- Nombres de archivos y assets en minúsculas con guiones.

---

## Decisiones de la fase 3 (13/11/2026)

### Escenas = frames de Figma exportados como imagen
- Alejandra pidió usar las imágenes tal cual. Cada escena es un frame de 1400 × 790 exportado a PNG 2x.
- Flujo: exportar en Figma → `design-exports/` (no se sube a git) → `npm run images` → `src/assets/images/scenes/<slug>.webp` (2800 px) y `<slug>-1400.webp`.
- El `<slug>` sale del nombre del frame en Figma (`TEXTO - PROYECTO 2` → `texto-proyecto-2`).
- El orden, títulos y textos alternativos viven en `src/js/scenes-data.js`. `render-scenes.js` genera las `<section data-scene>`; si falta una imagen, muestra un marcador con el nombre del frame.
- El frame mantiene su proporción y nunca se recorta (`components/_frame.scss`). Lo que va encima (zonas clicables, olas, personajes) se posiciona en % del frame.

### Navegación por capítulos (`src/js/chapter-route.js`)
- Orden: Marca personal (6) → Portada → Índice → Capítulos 1 a 9.
- → avanza una escena, también de un capítulo al siguiente. En la última escena del capítulo 9 vuelve al índice.
- ← retrocede una escena; en la primera escena de un capítulo vuelve al índice.
- En el índice, cada capítulo es un botón (`INDEX_HOTSPOTS` en `scenes-data.js`).
- Sin indicadores, contador ni barra de progreso. Se mantienen las flechas en pantalla y el swipe.
- Rueda del mouse: no. Inicio/Fin: no.

### Publicación
- GitHub Pages con GitHub Actions (`.github/workflows/deploy.yml`). `base: './'` en Vite.

### Animaciones de Figma (sección UI)
- Son componentes con variantes (prototipo entre variantes, sin keyframes legibles por MCP):
  OLEAJE (3 variantes, en casi todas las escenas de proyecto), BARQUILLO PRUEBA (bote, 4), PESCA (3),
  ELEVACIÓN (3), ARREBATO (2). Se usan en el capítulo 1 (Inicio, Contexto, Texto, Proceso, Resultados).
- Pendiente: exportar cada variante como capa (PNG/SVG con transparencia) y un video del prototipo para copiar tiempos.

---

## Decisiones de la fase 4 (15/11/2026) — escenas en HTML

### Las escenas dejan de ser imágenes
- Pedido de Alejandra: textos reales (no imagen fija) y recuadros donde va una foto.
- Una escena es HTML si existe plantilla para su slug en `src/js/templates/` (registro en `templates/index.js`). Si no, sigue como imagen exportada (o marcador).
- Hechas: **Índice** y **Capítulo 1 completo** (Inicio, Texto, Proceso, Fotografías, Resultados, Segundos resultados).
- «CONTEXTO - PROYECTO 1» (91:48) no es una escena: es la animación de elevación entre Inicio y Texto.

### Sistema de maquetación (`components/_html-frame.scss`)
- Medidas del Figma en px del frame 1400 × 790 como variables: `style="--x:462;--y:186;--w:795"` (helper `pos()`).
- **Modo frame** (≥ 900 px y apaisado): posición absoluta, `u(px)` = `px * 100cqw / 1400`. Se ve igual al Figma.
- **Modo flujo** (móvil / vertical): el texto se apila, se puede desplazar, el arte queda como franja abajo.
- Capas: `.art` (ilustraciones `.deco`, olas) detrás; `.frame--html` (textos `.fx`) delante.
- Imagen pendiente: `placeholder()` dibuja un recuadro con nombre del archivo esperado, tamaño y nodo de Figma.

### Animaciones del capítulo 1 (`scenes/_capitulo-1.scss`, según video del prototipo)
- Olas: recorren 3 posiciones (variantes de OLEAJE) en bucle, la delantera desfasada.
- Inicio: botellas flotando; la niña enciende el farol **solo la primera visita** (luego queda encendido).
- Inicio → Texto: elevación botella → botella con estrella → botella blanca → estrella, **solo la primera vez**.
- Texto ↔ Proceso: la misma estrella viaja del centro a la esquina (capa persistente `.props`).
- Proceso: la niña pesca (PESCA 1-3 en bucle).
- El controlador marca `html[data-scene]`, `html[data-from]`, `html[data-visited]` y `.scene.is-visited`; `--hold` en una escena alarga el bloqueo y retrasa sus textos.

### Assets
- Originales en `design-exports/`; optimizados (WebP, 2x del tamaño en pantalla) en `src/assets/images/capitulo-1/` e `indice/`.
- El lettering «índice» y el logo «ale» se recortaron del export INDICE.png: reemplazar por PNG con transparencia cuando estén.

### Pendientes
- Fuente **Ragick** (`.woff2`): hoy los títulos usan Poppins Bold y cortan distinto que en el Figma.
- Fotos del capítulo 1: `Fotografías` (`#escena-12`) ya tiene sus 8 imágenes optimizadas en WebP; quedan pendientes los recuadros de `Resultados` y `Segundos resultados`.
- Posición de SALIDA en Resultados (componente ARREBATO, sin datos por MCP): confirmar.
- Límite de llamadas del MCP de Figma (plan Starter): se usó la estructura guardada del archivo.

### Ajustes con el segundo video (15/11/2026, noche)
- Olas (versión final, 16/11): las dos olas son instancias del componente OLEAJE y cada una cambia de forma
  Default → Variant2 → Variant3 con fundido corto (ciclo `1.5 s`, ~`0.5 s` por variante como en el video). La trasera
  empieza en Variant3 y la delantera en Default. Durante cada transición la variante saliente mantiene `opacity: 1`
  hasta que la entrante llega al 100 % para evitar semitransparencias sobre el tallo del «1» o las botellas.
  Además, `.wave--back` y `.wave--front` tienen un filtro de brillo/saturación diferenciado para replicar el contraste
  bitono del video. Orden de capas como en Figma: ola trasera → barcos/botellas → ola delantera.
  Imágenes: `src/assets/images/capitulo-1/ola-default.webp` (= OLEAJE-1.png), `ola-variant3.webp` (= OLEAJE.png),
  `ola-variant2.webp` PROVISIONAL (Default desplazada media cresta) → reemplazar por el export del nodo 26:146.
- Elevación: la botella que sale del mar es STAR BOTTLE (`star-bottle.webp`, pálida, inclinada), ubicada en `.elev__waves`
  entre `.elev__wave--back` (`z-index: 1`) y `.elev__wave--front` (`z-index: 3`) y con ambas olas animadas.
- Proceso: la niña pescando es más pequeña (310 px de ancho, abajo a la izquierda).
- Resultados: «image 32» es el barco de papel vacío. ARREBATO: la niña, parada en el barco, tiene la estrella
  enganchada con la caña (SALIDA); la estrella se la lleva volando y el barco queda vacío.
- Limpieza: se eliminó el componente global provisional `.waves` (`components/_waves.scss` e `index.html`), ya que cada
  escena HTML renderiza sus propias olas con las capas del Figma.
- Responsive: en tablets el mar continúa bajo el frame; en móvil el contenido se centra y las imágenes ocupan ≤ 50 % de la altura.

### Imágenes del capítulo 1 (16/11/2026)
- Resultados y Segundos resultados ya tienen sus imágenes: `p1-prototipo-final.webp`, `p1-qr.webp`,
  `p1-menu-seleccion.webp`, `p1-modo-emergencia.webp`, `p1-celular.webp` (en `src/assets/images/capitulo-1/`).
  Se extrajeron de los SVG exportados de Figma (traían la foto incrustada) y se pasaron a WebP con el mismo
  encuadre y esquinas redondeadas. Originales en `design-exports/capitulo-1-originales/`.
- Segundos resultados: el celular central es `p1-chat.webp` = CHAT 1 (conversación) con el marco CEL encima,
  compuestos en una sola imagen con las posiciones del Figma (CHAT 1 en 16,20 dentro de PROT).
- Móvil: Fotografías en cuadrícula de 2 columnas por grupo; en Segundos resultados cada etiqueta va junto a su imagen.
- Rendimiento: NO usar `img.decode()` en imágenes de escenas ocultas (el navegador no las repintaba al mostrarse)
  ni `will-change` en cada `[data-anim]` (demasiadas capas de GPU: fotos y olas tardaban en pintarse).

### Mar de «Inicio» del capítulo 1 (16/11/2026, noche)
- Usa las 3 variantes reales de OLEAJE (Figma 26:149, 26:147, 26:144) exportadas como `oleaje 1/2/3.svg`
  (originales en `design-exports/capitulo-1-originales/`), convertidas a `src/assets/images/capitulo-1/oleaje-1/2/3.webp`.
- Orden: detrás de las botellas 3 → 1 → 2; delante 2 → 3 → 1 (constante `OLAS_INICIO` en `templates/capitulo-1.js`).
- Cambio con fundido (ritmo medido en el video del diseño): cada forma se ve 0.25 s y la siguiente aparece ENCIMA
  en 0.15 s con ease-in-out (paso 0.4 s, ciclo 1.2 s); la anterior sigue opaca debajo (helper `fadeWave`,
  animación `c1-ola-fundido` en `scenes/_capitulo-1.scss`; tiempos en `$ola-fundido` y `$ola-pausa`).
- Las demás escenas del capítulo siguen con el oleaje anterior (`OLAS`, ola-default/variant2/variant3).

- (16/11) Oleaje: todas las escenas del cap. 1 usan oleaje 1/2/3 con fundido (mismo orden que Inicio). Inicio a 1.2 s/ciclo; el resto `.wave-fade--lento` (×2) y a la altura antigua (637/738) para no tapar el barco. PESCA a 1.2 s/ciclo (`$pesca-ciclo`).
- (16/11) Elevación 9→10: las olas de `.elev` son las mismas de Inicio (sin pausa, en fase); el mar sigue completo hasta 68 % y se va a 84 %; la botella flota mostrando cuello y hombros. 10→11: la estrella vuela a su sitio en 450 ms girando (`c1-star-a-proceso`, solo en frame-mode).
- (16/11, fluidez) Elevación reescrita: UNA botella (`.elev__px` → `.elev__py` → `.elev__bottle`, x/y separados = trayectoria curva) entre las dos olas; dentro, star-bottle / botella-estrella / botella-blanca alineadas por el cuerpo y solo se funden. Cada tramo tiene su curva propia (antes ease-in-out en cada keyframe = frenazos). Estrella nace girando (340 ms). 10→11: el texto de «Texto» se va en 420 ms a la par de la estrella.
- SceneController: un pedido durante una transición queda en espera (antes se perdía); el bloqueo se libera al 60 % de la entrada principal.
- (17/11, responsive) Móvil: `.art` se agranda (`--art-k`: 1.7 / 1.35 ≥480 / 1 ≥640) y `--art-c` por escena elige qué parte queda al centro; la elevación usa `--art-w` y `--bs-end`. `.frame--html` lleva máscara inferior (texto se desvanece antes de las flechas), padding lateral máx. 40rem, y vuelve arriba al entrar en cada escena. UCD: círculos y letra proporcionales al ancho. QR 11rem en móvil. Cita de Resultado en párrafo itálico aparte. Tablets: cuerpo 17 px. Móvil horizontal: texto arriba.

---

## Decisiones de la fase 5 (23/11/2026) — capítulos 2 y 3 en HTML

- Referencia de movimiento: video del prototipo (`docs/video-prototipo-2026-11-23.md`). En Figma el cambio de
  escena es un **Dissolve** (~330 ms); en los capítulos 2 y 3 se mantiene el motor de escenas con `--shift: 2.2vw`
  (desplazamiento corto, se siente como fundido).
- Plantillas: `templates/capitulo-2.js` y `capitulo-3.js`. Estilos: `scenes/_arena.scss` (común: arena, sombras,
  pasos numerados `.paso`, láminas `.lamina`), `_capitulo-2.scss`, `_capitulo-3.scss`.
- Escenas nuevas en el manifiesto (vistas en el prototipo): `RESULTADO - PROYECTO 2` (500:1174) y
  `KIOSCO - PROYECTO 3` (556:1141, puente al capítulo 4).
- Movimiento continuo con `translate` / `rotate` / `scale` (propiedades individuales) para no chocar con el
  `transform` de entrada de `[data-anim]`.
- Animaciones: estrellas que saltan con sombra (Inicio 3), hojas que flotan sobre su sombra, ilustraciones que
  aparecen con rebote (`.pieza--pop`), estela dorada que se dibuja hasta el kiosco (`clip-path`), niña que pulsa el
  botón, círculos amarillos que laten, acercamiento al kiosco.
- `.ink`: texto azul oscuro sobre arena solo en modo frame; en móvil el texto lleva sombra azul para leerse sobre la arena.
- Posiciones: cap. 2 e Inicio 3 por MCP; el resto del cap. 3 medido sobre el video (1 px = 1 px del frame).
  Assets descargados por MCP en `design-exports/ref/`; WebP en `src/assets/images/capitulo-2/` y `capitulo-3/`.
- PROVISIONAL: en `RESULTADO - PROYECTO 2` la mancha con damero es la de «Texto» (image 58) agrandada; en el
  Figma sus cuadros llevan degradado azul. Reemplazar con el export de esa capa.
- Corregido respecto al Figma: breadcrumb de «Ilustraciones» (decía DrinkDer) y la errata «La idea central er».
- Rendimiento pendiente: todas las escenas cargan sus imágenes al inicio; en la primera carga la arena puede tardar
  unos segundos en aparecer. Conviene cargar solo la escena actual y las vecinas.

### Revisión cuadro a cuadro del video (24/11/2026)
- **Mar:** en el prototipo TODAS las escenas usan el ciclo de 1.2 s (0.25 s quieta + 0.15 s de fundido por forma);
  se quitó `.wave-fade--lento`. Capítulo 2 (Inicio): (atrás, delante) = (oleaje 1, 3) → (3, 2) → (2, 1);
  la 2 es la ola clara que «sube». Alturas medidas: borde del mar en y≈650 (capas en 637/738), Inicio 1 en 587/688.
- **Capítulos 2 y 3:** el cambio de escena es un fundido cruzado puro (320 ms, sin desplazar, sin escalonar).
  Se quitaron los movimientos que el prototipo no tiene (hojas flotando, ilustraciones que rebotan, estela que
  se dibuja, acercamiento y brillo del kiosco, balanceos de la niña).
- **Lo que sí se mueve (como el video):** estrellas que saltan (1.3 s, ~90 px, cambio rápido, desfasadas);
  la arena sube de Inicio 3 a Texto 3; el kiosco con su estela viaja entre Proceso ↔ Ilustraciones ↔ Resultados
  (Smart Animate, 0.4 s); la niña pulsa el botón; en «Resultado» del cap. 2 los cuadros pasan a degradado azul y
  los círculos se encienden al segundo.
- `mancha-resultado.webp` / `mancha-resultado-azul.webp`: image 58 recoloreada (arena → durazno, cuadros grises →
  crema) y capa de cuadros con degradado generada. PROVISIONAL hasta tener el export real.
- Inicio 1: «1» en y 99 y subtítulo en dos líneas cortando después de «del» (como el video).

---

## Decisiones de la fase 6 (24/11/2026) — todo el portafolio en HTML

- **Orden de capítulos (Figma y prototipo):** 4 MIRA, 5 Wendy's, 6 ITD Bootcamp, 7 Clínica, 8 Moodle, 9 Colecciones
  y un **Cierre** (`kind: 'outro'`, 2 escenas; su botón «Volver al inicio» lleva al índice). El índice se reordenó
  (el Figma del índice todavía muestra el orden viejo). `scenes-data.js` tiene los frames en el orden del Figma.
- **Portada** en HTML (`templates/portada.js`): imagen «MARCA ALE-09» (`assets/images/portada/portada.webp`) + texto
  de ayuda real. Portada → índice e índice ↔ capítulos son **cortes directos** (`_indice.scss`), como el prototipo.
- **Fuentes de verdad:** `docs/figma-estructura.xml` (estructura completa del Figma: posiciones y textos de cada capa)
  y el video `PORTAFOLIO 2026 - Google Chrome 2026-11-24 20-56-54.mp4` (`crop=1400:790:260:164`, 1 px = 1 px del frame).
  Guía para maquetar un capítulo: `docs/brief-capitulos.md`.
- **Assets:** los PNG que exporta Alejandra van en `src/assets/images/capitulo-N/`; `node scripts/optimize-chapters.mjs`
  los convierte a WebP (mismo nombre en minúsculas con guiones). En el código se importa SIEMPRE el `.webp`.
  Los PNG de bloques de texto no se usan: el texto va real.
- **Plantillas:** `templates/capitulo-4.js` … `capitulo-9.js`, `cierre.js`; estilos `scenes/_capitulo-N.scss`,
  `_cierre.scss`, `_portada-html.scss`. Prefijos de clase `cN-` / `cierre-`.
- **Movimiento (del video):** fundido cruzado puro en todos los capítulos del 2 en adelante (`$capitulos` en
  `_arena.scss`); mar `fadeWave` 1.2 s. Smart Animate del bloque «Frame 5» entre entregables de Wendy's (y Clínica,
  por analogía). MIRA Metodología: fila de estrellas que avanza a saltos y la niña que se asoma. ITD: los patrones de
  fruta cambian solo al navegar (no en bucle).
- **Arreglos comunes:** `.lamina` toma el ancho del Figma en modo frame; en móvil el número gigante del Inicio se oculta.
- **Pendientes (faltan exports):** MIRA — niña asomándose (ASOMO · Variant2, 590:1241, hoy oculta), estrella erguida
  (FILA DE ESTRELLAS 590:1116…), 2.ª pose de la niña de Inicio (563:1216). Colecciones — «(5) 1» y «(10) 1» usan recortes
  provisionales de una captura de Figma. Marca personal «Texto» y «Aplicación» siguen como marcador. Fuente Ragick.

### Correcciones con el video (24/11/2026, noche)
- Texto 2 y Resultado 2: fondo OLEAJE PLANO que cambia de forma (`.oleaje-plano-vivo`, 3 capas con `c1-ola-fundido`).
- Fotografías 2: las hojas van DELANTE de la tarjeta (`.art--frente`, z-index 2).
- «Resultado final 2» y «Resultado 2» son UNA escena: botón a +0.9 s, fundido al damero a +1.85 s, cuadros azules y
  círculos que laten a +2.85 s (`$rf-*` en `_capitulo-2.scss`).
- Inicio 3: estrellas con el patrón medido (6 estados, ciclo 1.37 s). Texto 3: la niña camina (imagen partida en 3).
- Resultados 3: cambia a la pose «¡ya sé!» a los 3 s (poses recortadas del video, PROVISIONAL → Frame 112 v2, 556:1124).
- «Kiosco 3» ya no es escena: es la apertura de Inicio 4 (MIRA) al llegar desde Resultados extras 3 (kiosco 2.6 s y
  fundido 0.3 s). La niña de MIRA saluda alternando dos poses (recortadas del video, PROVISIONAL → 563:1216).
- Faltan exports: ASOMO Variant2 (590:1241), CAMINANDO v2 (541:1081), capas separadas de Frame 113 (kiosco / estrella /
  ticket) para la animación del ticket, variantes de FILA DE ESTRELLAS.

### Correcciones con los videos de WhatsApp (26/11/2026)
- **El sitio empieza en la Portada**: se quitó «Marca personal» (6 escenas) del manifiesto. Todas las escenas
  bajaron 6 números (p. ej. Proceso 4 = `#escena-24`, Proceso parte 2 = `#escena-25`).
- **MIRA (cap. 4)**, Figma actualizado (MCP 240:344 + video):
  - Proceso: arena desde y 544, una sola ola y la niña grande abrazando la estrella (LANZA · Default).
  - Proceso parte 2: layout nuevo (logo 127,200 · «03» 764,144 · bocetos 764,285 · fila mini 0,628) y la niña
    LANZA lanza la estrella junto al logo: Default → Variant2 (+1 s) → la estrella vuela y se asienta (+1.3 s).
    Assets `lanza-default/v2/brazos/estrella.webp` sacados de «Property 1=…png».
  - Metodología: la niña que se asoma entra a los 1.9 s y mueve los brazos. PROVISIONAL: es la niña de brazos
    arriba de LANZA agrandada (falta export de ASOMO · Variant2).
  - Resultados y Resultados extra: sin mar; estrellas en las esquinas (la de Resultados aparece a +1.2 s).
  - Saludo del Inicio: «saluda b» se funde encima de «a» (sin transparencias) y las dos se mecen 2.5°.
- **Cap. 2 Resultado final:** botón a +0.25 s y corte al damero a +0.53 s, ya azul y con círculos encendidos.
- **Cap. 3:** estrellas de Inicio cambian de altura con fundido (una copia por altura); en la caminata las estrellas
  se mecen ±6°; Resultados cambia de pose a los 2 s (lo que muestran ambos videos).
- Revisado sin cambios: farol del cap. 1 (0.5 s on / 1.6 s off / 3.1 s on), índice → capítulos (corte directo).
- Sigue faltando: animación del ticket del kiosco (Frame 113 en capas), ASOMO Variant2, CAMINANDO v2.

### Exports nuevos de Alejandra (26/11/2026, noche)
- Originales en `src/assets/images/capitulos 3 y 4 faltante/` y `capitulo-3/`; WebP con nombre claro:
  `capitulo-3/salto-1…6` (JUMPING STARS, 736,108), `camina-estrella-1/2` (CAMINANDO, 108,168), `kiosco-v1…5`
  (Frame 113, 336,30 · 766×920), `resultados-pensando/idea` (Frame 112, 931,180); `capitulo-4/saluda-1/2`
  (Frame 114, 243,456), `asomo-nina` (image 81, 406,335), `fila-mini-1…5` (FILA DE ESTRELLAS, 0,628);
  `capitulo-2/resultado-damero-1/2/3` (fondo completo del Resultado, 1407×794).
- Todas las animaciones de variantes: copias apiladas; o la siguiente se funde encima de una que queda opaca
  (saludo, caminata, damero), o fundido corto por turnos (estrellas que saltan, kiosco), o cambio seco (fila mini).
- Cap. 2: Texto = una sola capa de agua que se desplaza despacio (6 s ida y vuelta). Resultado = agua quieta;
  botón a +1 s y corte al damero a +2.55 s (2 s más que el prototipo, pedido de Alejandra); oscuro → azul a
  +0.3 s y los círculos laten (variantes 2 ↔ 3).
- Cap. 4: la niña de Proceso y LANZA de Proceso parte 2 van en `.art--frente` (delante del mapa / del logo).
- Ya no se usan: `nina-estrellas`, `estrella`, `resultados-pose-a/b`, `saluda-a/b`, `kiosco.webp` (en cap. 4),
  `mancha-resultado(-azul)`.

### Cambios de pose sin transparencias (26/11/2026, madrugada)
- Regla: al alternar variantes de un personaje se usa cambio SECO (`step-end`, o 1 ms `linear` para un solo
  cambio con `forwards`): nunca dos poses visibles a la vez, porque la de abajo se ve a través de la de arriba.
  Aplica a saludo (cap. 4), caminata (cap. 3), LANZA, fila de Metodología, fila mini y estrellas del kiosco.
- Kiosco (escena 21): `kiosco-fijo.webp` («image 76», 608,30 · 494×849) fijo + `kiosco-estrellas-1…5`
  («image 77»…77-4, 336,592 · 431×359) que cambian cada 0.42 s.
- Metodología: la fila camina desde el inicio (salto de 54 px cada 0.85 s) y cada estrella alterna doblada
  («fila estrellas cami») / erguida («image 80»); la niña («image 81») entra a 1.91 s y se queda quieta.
- LANZA: la estrella que vuela solo aparece al lanzarla (`forwards`, no `both`; antes tapaba la cara).

### Navegación y últimos ajustes (26/11/2026)
- **Solo teclado (← →)**: se quitaron las flechas en pantalla (`index.html`, `main.js`); queda el deslizar en
  pantallas táctiles y los botones del índice.
- **← siempre va a la escena anterior** (se quitó la regla que en la 1.ª escena de un capítulo volvía al índice:
  parecía que el sitio «se reiniciaba»). → al final del Cierre sigue volviendo al índice.
- **Pulsaciones rápidas**: cada flecha cuenta desde la escena que ya está en espera (`_base` en
  `scene-controller.js`); volver a la escena actual anula la espera; mantener la tecla no dispara ráfagas.
- Escena 10 (Texto 2): OLEAJE PLANO con sus 3 variantes (`capitulo-2/agua-1…3.webp`) y el fundido del mar
  (`.wave-fade`, ciclo 1.2 s).
- Kiosco: las 5 exportaciones de las estrellas son 2 poses (77 = 77-1 = 77-2; 77-3 = 77-4); se alternan con
  el fundido del mar (ciclo 1.2 s), la de abajo opaca hasta que la nueva termina de entrar.
- Escena 25: la fila es la misma de Metodología (`filaEstrellas({…})`) a escala 0.398; el salto va en % del
  ancho de la pista para servir a cualquier tamaño.
- (26/11) Kiosco: la estrella sostiene el ticket (`capitulo-3/ticket-mini.webp`), entre el kiosco y las estrellas;
  pose A: centro (756, 691) girado −48°, pose B: 33 px más arriba y −62° (medido sobre Default / Variant4).
- (26/11) Olas: cada variante se ve 0.5 s más (`$ola-pausa` 0.75 s → paso 0.9 s, ciclo 2.7 s; `$ola-ciclo` 3 s).
  Afecta a todos los mares (`.wave-fade`) y al agua de la escena 10.
- (26/11, videos 1.48 AM) Caminata (cap. 3) y saludo (cap. 4): vuelven a fundido cruzado (~0.15–0.2 s), a pedido.
  Escena 25: tras el lanzamiento la estrella flota (Variant4 ↔ Variant3, 10 px, ciclo 1.25 s).
  Escena 26: estrellas que aparecen una a una (+1.1, +1.9, +3.5 s, 0.6 s cada una).
- (26/11, revisión) Escena 27: las estrellas NO desaparecen (era la cámara del video). Smart Animate: 25 → 26 la
  estrella del logo vuela a la de arriba; 26 → 27 cada estrella viaja a su nuevo sitio (0.6 s) y la quinta aparece.
  Más lentos a pedido: caminata (ciclo 1.4 s, fundido 0.35 s), saludo (1.6 s, 0.4 s), estrella flotante (1.8 s).
- (26/11, APROBADO por Alejandra) Cambio entre dos poses = «dos capas»: cada pose 0.6 s; la nueva entra ENCIMA en
  0.1 s mientras la de abajo sigue opaca (z-index 2 → 1 → 3) y recién después se apaga; nunca se ve transparente.
  Usado en el saludo (escena 21), la estrella que sube y baja (escena 25, `c4-dos-capas-a/b`, capa `c4-lanza__alta`
  = Variant3) y la caminata (escena 16, `c3-camina-capa`). Usar este estilo para futuros cambios de pose.
- (26/11) Escenas 26 y 27: cada estrella sube y baja 10 px con «dos capas» (`c4-flota-a`, ciclo 2.2 s: 1.1 s por
  posición, 0.5 s más lento que la estrella del logo). La aparición va en `.c4-estrella__flota`, el viaje entre
  escenas en `.c4-estrella`.

### Móvil (26/11/2026)
- **Deslizar**: `input.js` usa eventos táctiles (`touchstart/touchend`): izquierda = siguiente, derecha = anterior;
  cuenta si recorre ≥ 50 px, domina sobre el vertical y dura < 0.8 s. Portada: «Desliza a la izquierda o a la derecha».
- **Texto vs. ilustración**: en modo flujo el texto se desvanece al llegar a la franja de la ilustración
  (`--texto-fin` = 60 % de la franja, máx. 40dvh) y el relleno inferior deja subir el último párrafo por encima.
  Escenas sin ilustración (`.art:empty`) usan toda la pantalla.
- Auditoría automática en 375 × 812: ningún bloque se sale de la pantalla en las 77 escenas.
- **Pantallas más anchas que 16:9** (`js/sangrado.js`): el cuadro se centra y quedaban franjas; los fondos de
  ancho completo (x ≤ 5 y x + w ≥ 1395) se extienden hasta el borde: arena/mar/agua/velos solo a lo ancho, fotos
  a cuadro completo parejo; portada, marco del cierre, patrones (cap. 6) y la fila de estrellas no se tocan.
  `.art` en modo frame: `overflow-x: visible; overflow-y: clip`. Ilustraciones 3: fondo arena reforzado.
- (26/11) Ojo: `_capitulo-1.scss` tenía una regla GLOBAL `.scene--html .art { overflow-x: clip }` que anulaba el
  sangrado en muchas escenas. Ahora `.art` en modo frame es `overflow: visible` (la escena recorta al borde).
- (26/11) DrinkDer Resultado: el damero NO se estira (se corría bajo el texto); detrás va `.damero-fondo` (copia
  estirada) que rellena los costados. Niña del botón: `boton-antes.webp` («image 66») → `boton-aprieta.webp`
  («image 67», −20/−8 px del export) de +1 s a +1.6 s, con «dos capas». Escena 16: sombras bajo niña y estrellas.
