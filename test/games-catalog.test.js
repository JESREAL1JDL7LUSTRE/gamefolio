import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { games, getGameLayers, getRosterMeta, homeFavoriteIds, rosterCategories } from '../src/games.js';

test('games catalog registers all curated games and transparent action cutouts', async () => {
  const ids = games.map(({ id }) => id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.length >= 5);

  for (const game of games) {
    const meta = getRosterMeta(game.id);
    assert.ok(meta.protagonist, `${game.id} missing protagonist`);
    assert.ok(meta.categories.length > 0, `${game.id} needs a primary genre`);
    assert.equal(new Set(meta.categories).size, meta.categories.length, `${game.id} has duplicate genres`);
    assert.ok(meta.categories.every((category) => rosterCategories.includes(category) && category !== 'All'),
      `${game.id} must appear under each genre in the roster`);
    assert.ok(meta.accent.startsWith('#'), `${game.id} missing accent`);
    assert.ok(meta.actionSrc, `${game.id} missing actionSrc`);

    const { environment, subject } = getGameLayers(game);
    assert.ok(environment && subject, `${game.id} missing hero layers`);

    assert.notEqual(meta.actionSrc, subject, `${game.id} needs two distinct poses`);

    for (const src of [environment, subject, meta.actionSrc]) {
      const asset = await readFile(new URL(`../public${src}`, import.meta.url));
      assert.equal(asset.toString('ascii', 8, 12), 'WEBP', src);
      if (src === meta.actionSrc) {
        const chunk = asset.toString('ascii', 12, 16);
        const alpha = (chunk === 'VP8X' && (asset[20] & 0x10)) || (chunk === 'VP8L' && (asset[24] & 0x10));
        assert.ok(alpha, `${src} needs an alpha channel for the breakout`);
      }
    }
  }
});

test('Home favorites select five unique entries in the catalog', () => {
  const ids = new Set(games.map(({ id }) => id));
  assert.equal(homeFavoriteIds.length, 5);
  assert.equal(new Set(homeFavoriteIds).size, 5);
  assert.ok(homeFavoriteIds.every((id) => ids.has(id)));
});
