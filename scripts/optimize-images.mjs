// Runs before every build. Makes photos uploaded straight from a camera or phone
// web-ready: fixes rotation, shrinks anything over 2000px, and recompresses
// heavy files. Only touches files that need it; already-optimized photos are skipped.
// Changes happen in the build environment only, never in the repo.
import { readdir, stat, writeFile, readFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import sharp from 'sharp';

const ROOT = 'public/images';
const MAX = 2000;
const MAX_BYTES = 1.5 * 1024 * 1024;
const EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp']);

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(p);
    else if (EXTS.has(extname(entry.name).toLowerCase())) yield p;
  }
}

let fixed = 0;
for await (const file of walk(ROOT)) {
  const input = await readFile(file);
  const meta = await sharp(input).metadata();
  const tooBig = Math.max(meta.width ?? 0, meta.height ?? 0) > MAX;
  const tooHeavy = (await stat(file)).size > MAX_BYTES;
  const rotated = (meta.orientation ?? 1) > 1;
  if (!tooBig && !tooHeavy && !rotated) continue;

  let img = sharp(input).rotate().resize({ width: MAX, height: MAX, fit: 'inside', withoutEnlargement: true });
  const ext = extname(file).toLowerCase();
  if (ext === '.png') img = img.png({ compressionLevel: 9 });
  else if (ext === '.webp') img = img.webp({ quality: 80 });
  else img = img.jpeg({ quality: 80, progressive: true, mozjpeg: true });
  await writeFile(file, await img.toBuffer());
  fixed++;
  console.log(`optimized ${file}${tooBig ? ' (resized)' : ''}${rotated ? ' (rotated)' : ''}`);
}
console.log(`images: ${fixed} optimized`);
