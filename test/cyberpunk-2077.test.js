import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { cyberpunk2077 } from '../src/games/cyberpunk-2077/cyberpunk-2077.js';

test('Cyberpunk 2077 ships verified WebP media and moves subject farther than backdrop', async () => {
  const { layers } = cyberpunk2077.scene;
  const depths = Object.fromEntries(layers.map(({ role, depth }) => [role, depth]));
  assert.ok(depths.environment < depths.subject);
  assert.ok(cyberpunk2077.gallery.length >= 6);
  assert.deepEqual(
    cyberpunk2077.cast.map(({ id }) => id),
    ['v', 'adam-smasher', 'johnny-silverhand', 'panam-palmer'],
  );

  const files = [
    ...layers.map(({ src }) => src),
    ...cyberpunk2077.gallery.map(({ src }) => src),
    cyberpunk2077.journal.backdrop,
    ...cyberpunk2077.cast.map(({ portrait }) => portrait),
  ];

  for (const src of new Set(files)) {
    const asset = await readFile(new URL(`../public${src}`, import.meta.url));
    assert.equal(asset.toString('ascii', 8, 12), 'WEBP', src);
  }
});
