import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { getGameBySlug, getRosterMeta } from '../src/games.js';

test('Ninja Gaiden 4 pairs two playable poses and ships both scroll directions', async () => {
  const { id, scene, cast } = getGameBySlug('ninja-gaiden-4');
  const { cycle } = getRosterMeta(id);

  assert.deepEqual(scene.subjectCycle.subjects.map(({ id }) => id), ['ryu', 'yakumo']);
  assert.equal(scene.subjectCycle.intervalMs, cycle.intervalMs);
  assert.deepEqual(scene.subjectCycle.subjects.map(({ src }) => src), cycle.variants.map(({ idleSrc }) => idleSrc));
  assert.deepEqual(cast.map(({ id }) => id), ['yakumo', 'ryu', 'kagachi', 'seori']);
  const [environment, lightning, lead] = scene.layers;
  assert.equal(lightning.role, 'middle');
  assert.ok(lightning.depth > environment.depth && lightning.depth < lead.depth);

  const fighters = [...Object.values(scene.duel.down), ...Object.values(scene.duel.up)];
  assert.equal(new Set(fighters).size, 4);
  for (const src of [lightning.src, ...fighters, ...cycle.variants.map(({ actionSrc }) => actionSrc)]) {
    const asset = await readFile(new URL(`../public${src}`, import.meta.url));
    assert.equal(asset.toString('ascii', 8, 12), 'WEBP', src);
    const chunk = asset.toString('ascii', 12, 16);
    const alpha = (chunk === 'VP8X' && (asset[20] & 0x10)) || (chunk === 'VP8L' && (asset[24] & 0x10));
    assert.ok(alpha, `${src} needs transparency`);
  }
});
