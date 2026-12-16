import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import sharp from 'sharp';
import detailHeroImages from '../src/detail-hero-images.json' with { type: 'json' };
import playDiary from '../src/play-diary.json' with { type: 'json' };
import { assassinsCreed, assassinsCreedRoster } from '../src/games/assassins-creed/assassins-creed.js';
import { assassinsCreedBrotherhood, assassinsCreedBrotherhoodRoster } from '../src/games/assassins-creed-brotherhood/assassins-creed-brotherhood.js';
import { assassinsCreedII, assassinsCreedIIRoster } from '../src/games/assassins-creed-ii/assassins-creed-ii.js';
import { assassinsCreedIII, assassinsCreedIIIRoster } from '../src/games/assassins-creed-iii/assassins-creed-iii.js';
import { assassinsCreedIVBlackFlag, assassinsCreedIVBlackFlagRoster } from '../src/games/assassins-creed-iv-black-flag/assassins-creed-iv-black-flag.js';
import { assassinsCreedRevelations, assassinsCreedRevelationsRoster } from '../src/games/assassins-creed-revelations/assassins-creed-revelations.js';
import { assassinsCreedSyndicate, assassinsCreedSyndicateRoster } from '../src/games/assassins-creed-syndicate/assassins-creed-syndicate.js';
import { assassinsCreedUnity, assassinsCreedUnityRoster } from '../src/games/assassins-creed-unity/assassins-creed-unity.js';

function hasWebpAlpha(asset) {
  const chunk = asset.toString('ascii', 12, 16);
  return (chunk === 'VP8X' && (asset[20] & 0x10)) || (chunk === 'VP8L' && (asset[24] & 0x10));
}

const entries = [
  { game: assassinsCreed, roster: assassinsCreedRoster },
  { game: assassinsCreedII, roster: assassinsCreedIIRoster },
  { game: assassinsCreedBrotherhood, roster: assassinsCreedBrotherhoodRoster },
  { game: assassinsCreedRevelations, roster: assassinsCreedRevelationsRoster },
  { game: assassinsCreedIII, roster: assassinsCreedIIIRoster },
  { game: assassinsCreedIVBlackFlag, roster: assassinsCreedIVBlackFlagRoster },
  { game: assassinsCreedUnity, roster: assassinsCreedUnityRoster },
  { game: assassinsCreedSyndicate, roster: assassinsCreedSyndicateRoster },
];

test("all 8 Assassin's Creed entries ship verified WebP media, alpha cutouts, and diary records", async () => {
  for (const { game, roster } of entries) {
    const depths = Object.fromEntries(game.scene.layers.map(({ role, depth }) => [role, depth]));
    assert.ok(depths.environment < depths.subject, `${game.id} subject depth must exceed environment`);
    assert.ok(game.gallery.length >= 6, `${game.id} needs >= 6 gallery slides`);
    assert.equal(game.cast.length, 4, `${game.id} needs 4 cast portraits`);
    assert.ok(playDiary[game.id], `${game.id} missing in play-diary.json`);

    const allFiles = [
      game.titleArtwork.src,
      ...game.scene.layers.map(({ src }) => src),
      ...game.gallery.map(({ src }) => src),
      game.journal.backdrop,
      ...game.cast.map(({ portrait }) => portrait),
      roster.actionSrc,
      ...(game.scene.subjectCycle?.subjects.map(({ src }) => src) ?? []),
      ...(roster.cycle?.variants.flatMap(({ idleSrc, actionSrc }) => [idleSrc, actionSrc]) ?? []),
    ];

    for (const src of new Set(allFiles)) {
      const asset = await readFile(new URL(`../public${src}`, import.meta.url));
      assert.equal(asset.toString('ascii', 8, 12), 'WEBP', `${src} must be WebP`);
      if (src.endsWith('/environment.webp') || /\/(world|cast)-/.test(src)) {
        const { width } = await sharp(asset).metadata();
        assert.ok(width >= 1200, `${src} width ${width} must be >= 1200px HD`);
      }
      if (/\/(subject|action)(-[a-z-]+)?\.webp$/.test(src)) {
        const { height } = await sharp(asset).metadata();
        assert.ok(height >= 1000, `${src} height ${height} must be >= 1000px crisp cutout`);
      }
    }

    const alphaFiles = [
      game.titleArtwork.src,
      ...game.scene.layers.filter(({ role }) => role === 'subject').map(({ src }) => src),
      roster.actionSrc,
      ...(roster.cycle?.variants.flatMap(({ idleSrc, actionSrc }) => [idleSrc, actionSrc]) ?? []),
    ];

    for (const src of new Set(alphaFiles)) {
      const asset = await readFile(new URL(`../public${src}`, import.meta.url));
      assert.ok(hasWebpAlpha(asset), `${src} needs an alpha channel`);
    }

    const envLayer = game.scene.layers.find(({ role }) => role === 'environment');
    assert.ok(detailHeroImages[envLayer.src], `${envLayer.src} missing in detail-hero-images.json`);
  }

  assert.equal(
    playDiary['assassins-creed-unity'].gameplay,
    'https://www.youtube.com/playlist?list=PLjwhbOIO8BfqWIq916Ux5rhDDAOjkHvkQ',
  );
  assert.equal(assassinsCreedSyndicate.scene.subjectCycle.subjects.length, 2);
  assert.equal(assassinsCreedSyndicateRoster.cycle.variants.length, 2);
});
