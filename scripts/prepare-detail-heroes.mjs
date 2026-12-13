import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { games } from '../src/games.js';

const publicDir = path.resolve(import.meta.dirname, '../public');
const manifestPath = path.resolve(import.meta.dirname, '../src/detail-hero-images.json');
const sources = new Set(games.flatMap(({ scene }) => [
  ...scene.layers.map(({ src }) => src),
  ...(scene.subjectCycle?.subjects.map(({ src }) => src) ?? []),
]));
const manifest = {};

for (const src of sources) {
  const original = await readFile(path.join(publicDir, src.slice(1)));
  if (original.length < 55 * 1024) continue;

  const { width } = await sharp(original).metadata();
  const candidates = [];
  for (const target of new Set([768, 1080, 1440].map((size) => Math.min(width, size)))) {
    const image = await sharp(original).resize({ width: target }).webp({ quality: 78, alphaQuality: 100 }).toBuffer();
    if (image.length >= original.length * 0.9) continue;

    const rendition = src.replace(/\/([^/]+)\.[^/.]+$/, `/hero/$1-${target}.webp`);
    const output = path.join(publicDir, rendition.slice(1));
    await mkdir(path.dirname(output), { recursive: true });
    await writeFile(output, image);
    candidates.push({ src: rendition, width: target });
  }

  if (!candidates.length) continue;
  if (candidates.at(-1).width < Math.min(width, 1440)) candidates.push({ src, width });
  manifest[src] = {
    src: candidates.at(-1).src,
    srcSet: candidates.map((candidate) => `${candidate.src} ${candidate.width}w`).join(', '),
  };
}

await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
