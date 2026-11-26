// =============================================================================
// Convierte los frames exportados de Figma en WebP optimizados.
//
//   1. En Figma: selecciona los frames → Export → PNG 2x → guárdalos en
//      /design-exports (se pueden dejar con el nombre que Figma les pone).
//   2. npm run images
//
// Cada PNG genera dos archivos en src/assets/images/scenes/:
//   <slug>.webp       2800 px de ancho (pantallas retina / grandes)
//   <slug>-1400.webp  1400 px de ancho (resto)
//
// El <slug> sale del nombre del frame: "TEXTO - PROYECTO 2@2x.png" → "texto-proyecto-2".
// Ese mismo slug es el que usa src/js/scenes-data.js para encontrar la imagen.
// =============================================================================
import { readdir, mkdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(root, 'design-exports');
const OUT = path.join(root, 'src/assets/images/scenes');
const SIZES = [
  { width: 2800, suffix: '' },
  { width: 1400, suffix: '-1400' },
];
const force = process.argv.includes('--force');

export const slugify = (name) =>
  name
    .replace(/\.[^.]+$/, '') // extensión
    .replace(/@\dx$/i, '') // sufijo de escala de Figma
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '') // tildes
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const isNewer = async (src, out) => {
  try {
    return (await stat(src)).mtimeMs > (await stat(out)).mtimeMs;
  } catch {
    return true; // no existe la salida
  }
};

await mkdir(OUT, { recursive: true });
// Acepta subcarpetas por sección (marca-personal/, inicio/, proyecto-1/…): solo cuenta el nombre del archivo.
const files = (await readdir(SRC, { recursive: true }).catch(() => [])).filter((f) => /\.(png|jpe?g)$/i.test(f));

if (!files.length) {
  console.log('No hay PNG en /design-exports. Exporta los frames de Figma ahí y vuelve a correr.');
  process.exit(0);
}

let done = 0;
for (const file of files) {
  const slug = slugify(path.basename(file));
  const input = path.join(SRC, file);

  for (const { width, suffix } of SIZES) {
    const output = path.join(OUT, `${slug}${suffix}.webp`);
    if (!force && !(await isNewer(input, output))) continue;
    await sharp(input)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 82, effort: 5 })
      .toFile(output);
    done++;
  }
  console.log(`✓ ${file} → ${slug}.webp`);
}
console.log(`\n${done} archivos generados en src/assets/images/scenes/`);
