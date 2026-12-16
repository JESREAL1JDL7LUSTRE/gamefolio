import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { helldivers2, helldivers2Roster } from '../src/games/helldivers-2/helldivers-2.js';

function hasWebpAlpha(asset) {
  const chunk = asset.toString('ascii', 12, 16);
  return (chunk === 'VP8X' && (asset[20] & 0x10)) || (chunk === 'VP8L' && (asset[24] & 0x10));
}

test('Helldivers 2 ships verified WebP media and moves subject farther than backdrop', async () => {
  const { layers } = helldivers2.scene;
  const depths = Object.fromEntries(layers.map(({ role, depth }) => [role, depth]));
  assert.ok(depths.environment < depths.middle);
  assert.ok(depths.middle < depths.subject);
  assert.ok(helldivers2.gallery.length >= 6);
  assert.deepEqual(
    helldivers2.cast.map(({ id }) => id),
    ['helldiver', 'enemies-of-super-earth', 'general-brasch', 'eagle-one'],
  );

  const files = [
    helldivers2.titleArtwork.src,
    ...layers.map(({ src }) => src),
    ...helldivers2.gallery.map(({ src }) => src),
    helldivers2.journal.backdrop,
    ...helldivers2.cast.map(({ portrait }) => portrait),
    helldivers2Roster.actionSrc,
  ];

  for (const src of new Set(files)) {
    const asset = await readFile(new URL(`../public${src}`, import.meta.url));
    assert.equal(asset.toString('ascii', 8, 12), 'WEBP', src);
  }

  for (const src of [
    helldivers2.titleArtwork.src,
    '/helldivers-2/middle.webp',
    '/helldivers-2/subject-salute.webp',
    helldivers2Roster.actionSrc,
  ]) {
    const asset = await readFile(new URL(`../public${src}`, import.meta.url));
    assert.ok(hasWebpAlpha(asset), `${src} needs an alpha channel`);
  }
});
