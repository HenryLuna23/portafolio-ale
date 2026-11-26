# Fase 1 — Lectura del Figma

Archivo: **PORTAFOLIO 2026** (`ffg7dArKlSEWVA6zBnkjYS`), una sola página ("Page 1").
Leído por MCP el 13/11/2026. Frames revisados en detalle: Portada (371:1074), Colores (153:491), Inicio P2 (145:320), Texto P2 (145:341), Proceso P2 (145:353). El resto, por estructura (metadata).

---

## 1. Escenas

Todos los frames de contenido miden **1400 × 790**. El archivo está organizado como una **cuadrícula**: cada fila (sección) es un proyecto y, dentro de la fila, los frames van de izquierda a derecha.

| # | Sección | Frames (en orden de izquierda a derecha) | Total |
|---|---|---|---|
| 0 | INICIO | Portada (142:196), Índice (142:215) | 2 |
| — | MARCA PERSONAL | Portada marca, Texto, Colores, Tarjeta de presentación, Aplicación, CV | 6 |
| 1 | PROYECTO 1 | Inicio, Contexto, Texto, Proceso, Fotografías, Resultados, Segundos resultados | 7 |
| 2 | PROYECTO 2 — DrinkDer | Inicio, Texto, Proceso, Fotografías, Fotografías 2, Resultado final | 6 |
| 3 | PROYECTO 3 — Barlleno Tickets | Inicio, Texto, Proceso, Ilustraciones, Resultados, Resultados extras | 6 |
| 4 | PROYECTO 4 | Inicio, Texto, Metodología, Proceso, Proceso parte 2, Resultados, Resultados extra | 7 |
| 5 | PROYECTO 5 | Inicio, Texto, Proceso, Metodología, Resultados, Entregables 1–10 | 15 |
| 6 | PROYECTO 6 — ITD Bootcamp | Inicio, Texto, Proceso técnico, Proceso, Resultados, Entregables 1–3, "Resultados mas P3" | 9 |
| 7 | PROYECTO 7 — Clínica Parroquial Cristo Redentor | Inicio, Texto, Proceso, Proceso técnico, Entregables 1–4 (+1 duplicado de nombre) | 9 |
| 8 | PROYECTO 8 — Rediseño de Moodle | Inicio, Texto, Proceso, Resultados, Evidencia, Resultados extra | 6 |
| 9 | PROYECTO 9 | Inicio, Texto, Proceso, Resultado 1–3, Entregable 1–3 | 9 |

**≈ 76 escenas de portafolio + 6 de marca personal.**

La sección **UI** no son escenas: es la biblioteca de componentes (Oleaje, Elevación, Pesca, Arrebato, Barquillo, estrellas).

### Plantillas que se repiten
Casi todas las escenas son variaciones de 5 plantillas, lo que permite construirlas como **componentes reutilizables**:

1. **Inicio de proyecto** — número gigante (560 px) a la izquierda, título (110 px) + subtítulo (42 px), créditos del equipo, cliente.
2. **Texto** — bloques "Contexto / El reto / Usuario o Metodología" (título 42 px + párrafo 15 px justificado) + una imagen.
3. **Proceso** — pasos numerados "01, 02…" (96 px) + diagrama de círculos superpuestos (UCD / Design Thinking).
4. **Galería / Entregable** — imágenes con marco redondeado + pie de foto.
5. **Resultado** — bloque "Resultado:" + mockup + código QR.

Elementos comunes a todas: **breadcrumb** arriba a la derecha (nombre del proyecto, Ragick 15 px) y **oleaje** (dos capas de olas en la parte inferior).

---

## 2. Tokens

El archivo **no tiene variables ni estilos de Figma definidos**; los valores salen de los nodos.

### Colores (frame "COLORES" de marca personal)
| Token | Hex | Uso observado |
|---|---|---|
| `navy` | `#1B2559` | Fondo principal |
| `navy-deep` | `#17204C` | Fondo de "Inicio" (arriba del degradado) |
| `navy-darker` | `#151D46` | Paso intermedio del degradado de "Inicio" |
| `navy-mid` | `#233074` | Paso intermedio del degradado de "Texto/Proceso" |
| `royal` | `#3A4FBF` | Final del degradado (zona de las olas) |
| `blue` | `#2F63E0` | Paleta de marca |
| `sky` | `#6BB6EE` | Títulos, números, breadcrumb |
| `cream` | `#F2E6D3` | Paleta de marca |
| `gold` | `#F6B91E` | Paleta de marca (y dorado de la portada) |
| `white` | `#FFFFFF` | Texto de párrafo |

Degradados:
- **Inicio:** `navy-deep 47.6% → navy-darker 75% → navy 100%` (vertical).
- **Texto:** `navy 47.6% → navy-mid 75% → royal 100%`.
- **Proceso:** `navy 38.9% → navy-mid 66.8% → royal 100%`.

Contraste: `sky` sobre `navy` ≈ 6.9:1 y blanco sobre `navy` ≈ 14:1 → pasan AA.

### Tipografías
| Familia | Pesos | Uso |
|---|---|---|
| **Ragick** (display) | Regular | Números, títulos, subtítulos, breadcrumb |
| **Poppins** | Regular 400, Bold 700 | Párrafos, créditos, etiquetas |

| Token | Figma (a 1400 px) | Uso |
|---|---|---|
| `hero` | 560 px | Número del proyecto |
| `display` | 110 px | Título del proyecto |
| `number` | 96 px | Pasos "01", "02" |
| `h2` | 42 px | Títulos de bloque y subtítulo |
| `h3` | 24 px | Título de paso |
| `body` | 15 px | Párrafos (justificados), créditos |
| `eyebrow` | 15 px (Ragick) | Breadcrumb |
| `caption` | 10 px (Poppins Bold) | Texto dentro de los círculos |

Interlineado: `normal` en todo el archivo.

### Espaciados y radios
- Separación título → párrafo: **12 px**. Número → título de paso: **7 px**.
- Márgenes laterales habituales: ~80–140 px. Breadcrumb a 50 px del borde superior y ~38 px del derecho.
- Radios: **14 px** (imágenes de proceso) y **20 px** (imágenes destacadas).
- Olas: dos capas de 1413 × 257 px, en y = 637 y y = 738.

---

## 3. Assets

### Del sistema (se usan en todas las escenas)
| Asset | Nodo | Formato sugerido |
|---|---|---|
| Ola, capa trasera (Variant3) | 26:148 | WebP o SVG |
| Ola, capa delantera (Default) | 26:144 | WebP o SVG |
| Círculos del diagrama UCD | 145:362… | Se pueden hacer en CSS (no hace falta asset) |
| Estrellas (5 variantes) | 5:8–5:12 | SVG |
| Componentes Elevación, Pesca, Arrebato, Barquillo | 91:23, 214:66, 224:131, 14:56 | Pendiente saber dónde se usan |

### Portada e índice
- **La portada (142:303 "MARCA ALE-09") y el índice (142:304 "MARCA ALE-10") son imágenes planas** de 1400 × 790, no capas editables.

### Por proyecto
Fotos, mockups, capturas de prototipo, ilustraciones y códigos QR (≈ 60 imágenes). Se cargarán como `src/assets/images/p{N}-{escena}-{nombre}.webp`.

### Fuentes
- **Ragick**: fuente comercial, necesito el archivo (`.woff2`) y confirmar la licencia web.
- **Poppins**: libre (Google Fonts), la instalo desde npm (`@fontsource/poppins`).

---

## 4. Animaciones

- **No hay animaciones de prototipo** legibles por MCP (sin Smart Animate ni interacciones definidas).
- Los componentes **Oleaje** (3 variantes) y **Elevación** (variantes de 2131 px de ancho) parecen pensados para animarse (olas en movimiento, paneo horizontal).
- Propuesta inicial (centralizada en `_tokens.scss`):

| Token | Valor | Uso |
|---|---|---|
| `dur-scene` | 900 ms | Transición entre escenas |
| `dur-element` | 700 ms | Entrada de cada elemento |
| `stagger` | 80 ms | Retraso entre elementos |
| `ease-out` | `cubic-bezier(.22, 1, .36, 1)` | Entradas |
| `ease-in` | `cubic-bezier(.64, 0, .78, 0)` | Salidas |
| `shift` | 6 vw | Distancia del desplazamiento |

---

## 5. Cosas a revisar en el Figma (posibles errores)

- P3 "Ilustraciones": el breadcrumb dice "DrinkDer…" (debería ser "Barlleno Tickets").
- P8 "Evidencia" y "Resultados extra": el breadcrumb dice "ITD Bootcamp…" (debería ser "Rediseño de Moodle").
- P7: dos frames se llaman "ENTREGABLE 3".
- P6: un frame se llama "RESULTADOS MAS P3".
- P2 Proceso: errata "La idea central **er** convertir…".
- P3: hay un hueco en la fila (no hay frame entre Inicio y Texto, a diferencia de P1).

---

## 6. Dudas para confirmar antes de maquetar

1. **¿Navegación en dos ejes?** El Figma es una cuadrícula (proyectos en filas, escenas en columnas). Propongo: ←/→ dentro del proyecto, ↑/↓ para saltar de proyecto. ¿O todo en una sola línea de ~76 escenas?
2. **Indicadores:** con 76 escenas, los puntos no caben. Propongo barra de progreso + "Proyecto 2 · 3/6" + menú para saltar a un proyecto (el índice ya cumple esa función).
3. **Portada e índice:** ¿los reconstruyo en HTML (texto real, accesible, animable) o uso las imágenes tal cual?
4. **Marca personal:** ¿va dentro de la landing? ¿En qué orden (antes o después de los proyectos)?
5. **Ragick:** ¿tienes el archivo de la fuente y licencia para web?
6. **Olas:** ¿deben moverse (animación continua) o son estáticas?
7. **Componentes Elevación / Pesca / Arrebato / Barquillo:** ¿dónde aparecen?
8. ¿Loop al final, rueda del mouse, hosting y fecha de assets (sección 12 del CLAUDE.md)?
