import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { godOfWarRagnarok } from '../src/games/god-of-war-ragnarok/god-of-war-ragnarok.js';

test('God of War Ragnarok ships verified WebP media and moves subject farther than backdrop', async () => {
  const { layers } = godOfWarRagnarok.scene;
  const depths = Object.fromEntries(layers.map(({ role, depth }) => [role, depth]));
  assert.ok(depths.environment < depths.subject);
  assert.ok(godOfWarRagnarok.gallery.length >= 6);
  assert.deepEqual(godOfWarRagnarok.cast.map(({ id }) => id), ['kratos', 'odin', 'atreus', 'freya']);

  const files = [
    ...layers.map(({ src }) => src),
    ...godOfWarRagnarok.gallery.map(({ src }) => src),
    godOfWarRagnarok.journal.backdrop,
    ...godOfWarRagnarok.cast.map(({ portrait }) => portrait),
  ];

  for (const src of new Set(files)) {
    const asset = await readFile(new URL(`../public${src}`, import.meta.url));
    assert.equal(asset.toString('ascii', 8, 12), 'WEBP', src);
  }
});
