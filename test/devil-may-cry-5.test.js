import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { devilMayCry5, devilMayCry5Roster } from '../src/games/devil-may-cry-5/devil-may-cry-5.js';

function hasWebpAlpha(asset) {
  const chunk = asset.toString('ascii', 12, 16);
  return (chunk === 'VP8X' && (asset[20] & 0x10)) || (chunk === 'VP8L' && (asset[24] & 0x10));
}

test('Devil May Cry 5 ships verified WebP media and moves subject farther than backdrop', async () => {
  const { layers, subjectCycle } = devilMayCry5.scene;
  const depths = Object.fromEntries(layers.map(({ role, depth }) => [role, depth]));
  assert.ok(depths.environment < depths.subject);
  assert.ok(devilMayCry5.gallery.length >= 6);
  assert.deepEqual(
    devilMayCry5.cast.map(({ id }) => id),
    ['nero', 'vergil', 'dante', 'v'],
  );
  assert.equal(subjectCycle.intervalMs, 3000);
  assert.deepEqual(
    subjectCycle.subjects.map(({ id }) => id),
    ['nero', 'dante', 'vergil'],
  );
  assert.equal(devilMayCry5Roster.cycle.intervalMs, 3000);
  assert.deepEqual(
    devilMayCry5Roster.cycle.variants.map(({ id }) => id),
    ['nero', 'dante', 'vergil'],
  );

  const files = [
    ...layers.map(({ src }) => src),
    ...subjectCycle.subjects.map(({ src }) => src),
    ...devilMayCry5.gallery.map(({ src }) => src),
    devilMayCry5.journal.backdrop,
    ...devilMayCry5.cast.map(({ portrait }) => portrait),
  ];

  for (const src of new Set(files)) {
    const asset = await readFile(new URL(`../public${src}`, import.meta.url));
    assert.equal(asset.toString('ascii', 8, 12), 'WEBP', src);
  }

  for (const variant of devilMayCry5Roster.cycle.variants) {
    for (const src of [variant.idleSrc, variant.actionSrc]) {
      const asset = await readFile(new URL(`../public${src}`, import.meta.url));
      assert.equal(asset.toString('ascii', 8, 12), 'WEBP', src);
      assert.ok(hasWebpAlpha(asset), `${src} needs an alpha channel`);
    }
  }
});
