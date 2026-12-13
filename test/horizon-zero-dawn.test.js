import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { horizonZeroDawn, horizonZeroDawnRoster } from '../src/games/horizon-zero-dawn/horizon-zero-dawn.js';

function hasWebpAlpha(asset) {
  const chunk = asset.toString('ascii', 12, 16);
  return (chunk === 'VP8X' && (asset[20] & 0x10)) || (chunk === 'VP8L' && (asset[24] & 0x10));
}

test('Horizon Zero Dawn ships verified WebP media and moves subject farther than backdrop', async () => {
  const { layers } = horizonZeroDawn.scene;
  const depths = Object.fromEntries(layers.map(({ role, depth }) => [role, depth]));
  assert.ok(depths.environment < depths.middle);
  assert.ok(depths.middle < depths.subject);
  assert.ok(horizonZeroDawn.gallery.length >= 6);
  assert.deepEqual(
    horizonZeroDawn.cast.map(({ id }) => id),
    ['aloy', 'helis', 'sylens', 'rost'],
  );

  const files = [
    ...layers.map(({ src }) => src),
    ...horizonZeroDawn.gallery.map(({ src }) => src),
    horizonZeroDawn.journal.backdrop,
    ...horizonZeroDawn.cast.map(({ portrait }) => portrait),
    horizonZeroDawnRoster.actionSrc,
  ];

  for (const src of new Set(files)) {
    const asset = await readFile(new URL(`../public${src}`, import.meta.url));
    assert.equal(asset.toString('ascii', 8, 12), 'WEBP', src);
  }

  for (const src of ['/horizon-zero-dawn/subject.webp', '/horizon-zero-dawn/middle.webp', horizonZeroDawnRoster.actionSrc]) {
    const asset = await readFile(new URL(`../public${src}`, import.meta.url));
    assert.ok(hasWebpAlpha(asset), `${src} needs an alpha channel`);
  }
});
