// =============================================================================
// Convierte las capas PNG exportadas de Figma que están en
// src/assets/images/capitulo-N/ (y capitulo-final/) en WebP optimizados, en la
// misma carpeta y con nombre en minúsculas y guiones:
//   "Group5 MIRA™ - 05192026 1.png" → "group5-mira-05192026-1.webp"
// Máximo 2400 px de ancho (2x del tamaño más grande en pantalla).
// Los PNG originales no se importan en el código, así que no entran al build.
//   node scripts/optimize-chapters.mjs [--force]
// =============================================================================
import { readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE = path.join(root, 'src/assets/images');
const force = process.argv.includes('--force');
const MAX = 2400;

const slugify = (name) =>
  name
    .replace(/\.[^.]+$/, '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[™®©]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const dirs = (await readdir(BASE)).filter((d) => /^capitulo-(\d+|final)$/.test(d));
let n = 0;
for (const dir of dirs) {
  const files = (await readdir(path.join(BASE, dir))).filter((f) => /\.png$/i.test(f));
  for (const f of files) {
    const src = path.join(BASE, dir, f);
    const out = path.join(BASE, dir, `${slugify(f)}.webp`);
    try {
      if (!force && (await stat(out)).mtimeMs >= (await stat(src)).mtimeMs) continue;
    } catch {}
    const img = sharp(src);
    const { width } = await img.metadata();
    await img
      .resize({ width: Math.min(width, MAX), withoutEnlargement: true })
      .webp({ quality: 82, alphaQuality: 90, effort: 5 })
      .toFile(out);
    n++;
  }
}
console.log(`${n} imágenes convertidas.`);
