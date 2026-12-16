import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { splitFiction, splitFictionRoster } from '../src/games/split-fiction/split-fiction.js';

function hasWebpAlpha(asset) {
  const chunk = asset.toString('ascii', 12, 16);
  return (chunk === 'VP8X' && (asset[20] & 0x10)) || (chunk === 'VP8L' && (asset[24] & 0x10));
}

test('Split Fiction ships verified WebP media and moves subject farther than backdrop', async () => {
  const { layers } = splitFiction.scene;
  const depths = Object.fromEntries(layers.map(({ role, depth }) => [role, depth]));
  assert.ok(depths.environment < depths.middle);
  assert.ok(depths.middle < depths.subject);
  assert.ok(splitFiction.gallery.length >= 6);
  assert.deepEqual(
    splitFiction.cast.map(({ id }) => id),
    ['mio-hudson', 'jd-rader', 'zoe-foster', 'dark-mio'],
  );

  const files = [
    splitFiction.titleArtwork.src,
    ...layers.map(({ src }) => src),
    ...splitFiction.gallery.map(({ src }) => src),
    splitFiction.journal.backdrop,
    ...splitFiction.cast.map(({ portrait }) => portrait),
    splitFictionRoster.actionSrc,
  ];

  for (const src of new Set(files)) {
    const asset = await readFile(new URL(`../public${src}`, import.meta.url));
    assert.equal(asset.toString('ascii', 8, 12), 'WEBP', src);
  }

  for (const src of [
    splitFiction.titleArtwork.src,
    '/split-fiction/middle.webp',
    '/split-fiction/subject.webp',
    splitFictionRoster.actionSrc,
  ]) {
    const asset = await readFile(new URL(`../public${src}`, import.meta.url));
    assert.ok(hasWebpAlpha(asset), `${src} needs an alpha channel`);
  }
});
