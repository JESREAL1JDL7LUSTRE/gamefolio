import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { firstLight, firstLightRoster } from '../src/games/007-first-light/007-first-light.js';

function hasWebpAlpha(asset) {
  const chunk = asset.toString('ascii', 12, 16);
  return (chunk === 'VP8X' && (asset[20] & 0x10)) || (chunk === 'VP8L' && (asset[24] & 0x10));
}

test('007 First Light ships verified WebP media and moves subject farther than backdrop', async () => {
  const { layers } = firstLight.scene;
  const depths = Object.fromEntries(layers.map(({ role, depth }) => [role, depth]));
  assert.ok(depths.environment < depths.middle);
  assert.ok(depths.middle < depths.subject);
  assert.ok(firstLight.gallery.length >= 6);
  assert.deepEqual(
    firstLight.cast.map(({ id }) => id),
    ['james-bond', 'bawma', 'john-greenway', 'miss-roth'],
  );

  const files = [
    firstLight.titleArtwork.src,
    ...layers.map(({ src }) => src),
    ...firstLight.gallery.map(({ src }) => src),
    firstLight.journal.backdrop,
    ...firstLight.cast.map(({ portrait }) => portrait),
    firstLightRoster.actionSrc,
  ];

  for (const src of new Set(files)) {
    const asset = await readFile(new URL(`../public${src}`, import.meta.url));
    assert.equal(asset.toString('ascii', 8, 12), 'WEBP', src);
  }

  for (const src of [
    firstLight.titleArtwork.src,
    '/007-first-light/middle.webp',
    '/007-first-light/subject.webp',
    firstLightRoster.actionSrc,
  ]) {
    const asset = await readFile(new URL(`../public${src}`, import.meta.url));
    assert.ok(hasWebpAlpha(asset), `${src} needs an alpha channel`);
  }
});
