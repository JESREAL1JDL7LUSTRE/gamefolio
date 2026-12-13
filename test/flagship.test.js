import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { flagship } from '../src/games/phantom-blade-zero/game.js';

test('the flagship ships its media and moves the character farther than the scenery', async () => {
  const { layers } = flagship.scene;
  const depths = Object.fromEntries(layers.map(({ role, depth }) => [role, depth]));
  assert.ok(depths.environment < depths.middle && depths.middle < depths.subject);
  assert.ok(flagship.gallery.length > 1);
  assert.deepEqual(flagship.cast.map(({ id }) => id), ['soul', 'zuo-shang', 'mo-yuan', 'mu-tianmiao']);

  const files = [
    ...layers.map(({ src }) => src),
    ...flagship.gallery.map(({ src }) => src),
    flagship.journal.backdrop,
    ...flagship.cast.map(({ portrait }) => portrait),
  ];

  for (const src of new Set(files)) {
    const asset = await readFile(new URL(`../public${src}`, import.meta.url));
    assert.equal(asset.toString('ascii', 8, 12), 'WEBP', src);
  }
});
