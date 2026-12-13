import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { eldenRing } from '../src/games/elden-ring/elden-ring.js';

test('Elden Ring ships verified WebP media and moves subject farther than backdrop', async () => {
  const { layers } = eldenRing.scene;
  const depths = Object.fromEntries(layers.map(({ role, depth }) => [role, depth]));
  assert.ok(depths.environment < depths.subject);
  assert.ok(eldenRing.gallery.length >= 6);
  assert.deepEqual(
    eldenRing.cast.map(({ id }) => id),
    ['tarnished', 'malenia', 'ranni', 'melina'],
  );

  const files = [
    ...layers.map(({ src }) => src),
    ...eldenRing.gallery.map(({ src }) => src),
    eldenRing.journal.backdrop,
    ...eldenRing.cast.map(({ portrait }) => portrait),
    '/elden-ring/elden-ring-emblem.webp',
  ];

  for (const src of new Set(files)) {
    const asset = await readFile(new URL(`../public${src}`, import.meta.url));
    assert.equal(asset.toString('ascii', 8, 12), 'WEBP', src);
  }
});
