/**
 * Memotong tangkapan layar mentah menjadi public/images/panduan/<slug>/*.webp.
 * Bagian yang dipotong ada di potong.json: [berkas mentah, x, y, lebar, tinggi].
 *
 * node scripts/panduan-usaha/gambar.mjs <folder tangkapan> [slug]
 * Tangkapan mentah: <folder>/<slug>/*.png (HP 1080×2400, tablet 2560×1600).
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const here = dirname(fileURLToPath(import.meta.url));
const [, , raw, only] = process.argv;
if (!raw) throw new Error('Sebutkan folder tangkapan layar mentah.');
const specs = JSON.parse(readFileSync(join(here, 'potong.json'), 'utf8'));
const sizeFile = join(here, '../../src/data/site/panduanUsaha/ukuran.json');
const sizes = existsSync(sizeFile) ? JSON.parse(readFileSync(sizeFile, 'utf8')) : {};
let count = 0;
const missing = [];
for (const [slug, shots] of Object.entries(specs)) {
  if (only && only !== slug) continue;
  const out = join(here, '../../public/images/panduan', slug);
  mkdirSync(out, { recursive: true });
  await Promise.all(Object.entries(shots).map(async ([name, [file, left, top, width, height]]) => {
    const src = join(raw, slug, `${file}.png`);
    if (!existsSync(src)) return missing.push(`${slug}/${name}`);
    const { width: w, height: h } = await sharp(src).extract({ left, top, width, height })
      .resize({ width: Math.min(width, width > 1400 ? 1600 : 900) })
      .webp({ quality: 82 }).toFile(join(out, `${name}.webp`));
    sizes[`${slug}/${name}`] = [w, h];
    count++;
  }));
}
writeFileSync(sizeFile, `${JSON.stringify(Object.fromEntries(Object.entries(sizes).sort()), null, 1)}\n`);
console.log(`✅ ${count} gambar${missing.length ? `, belum ada: ${missing.join(" ")}` : ""}`);
if (missing.length) process.exitCode = 1;
