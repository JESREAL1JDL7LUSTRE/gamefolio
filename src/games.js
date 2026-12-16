import { aPlagueTaleInnocence, aPlagueTaleInnocenceRoster } from './games/a-plague-tale-innocence/a-plague-tale-innocence.js';
import { assassinsCreed, assassinsCreedRoster } from './games/assassins-creed/assassins-creed.js';
import { assassinsCreedBrotherhood, assassinsCreedBrotherhoodRoster } from './games/assassins-creed-brotherhood/assassins-creed-brotherhood.js';
import { assassinsCreedII, assassinsCreedIIRoster } from './games/assassins-creed-ii/assassins-creed-ii.js';
import { assassinsCreedIII, assassinsCreedIIIRoster } from './games/assassins-creed-iii/assassins-creed-iii.js';
import { assassinsCreedIVBlackFlag, assassinsCreedIVBlackFlagRoster } from './games/assassins-creed-iv-black-flag/assassins-creed-iv-black-flag.js';
import { assassinsCreedRevelations, assassinsCreedRevelationsRoster } from './games/assassins-creed-revelations/assassins-creed-revelations.js';
import { assassinsCreedSyndicate, assassinsCreedSyndicateRoster } from './games/assassins-creed-syndicate/assassins-creed-syndicate.js';
import { assassinsCreedUnity, assassinsCreedUnityRoster } from './games/assassins-creed-unity/assassins-creed-unity.js';
import { firstLight, firstLightRoster } from './games/007-first-light/007-first-light.js';
import { batmanArkhamKnight, batmanArkhamKnightRoster } from './games/batman-arkham-knight/batman-arkham-knight.js';
import { blackMythWukong, blackMythWukongRoster } from './games/black-myth-wukong/black-myth-wukong.js';
import { cyberpunk2077 } from './games/cyberpunk-2077/cyberpunk-2077.js';
import { detroitBecomeHuman, detroitBecomeHumanRoster } from './games/detroit-become-human/detroit-become-human.js';
import { devilMayCry5, devilMayCry5Roster } from './games/devil-may-cry-5/devil-may-cry-5.js';
import { eldenRing } from './games/elden-ring/elden-ring.js';
import { flagship } from './games/phantom-blade-zero/game.js';
import { ghostOfTsushima } from './games/ghost-of-tsushima/ghost-of-tsushima.js';
import { godOfWarRagnarok } from './games/god-of-war-ragnarok/god-of-war-ragnarok.js';
import { helldivers2, helldivers2Roster } from './games/helldivers-2/helldivers-2.js';
import { horizonZeroDawn, horizonZeroDawnRoster } from './games/horizon-zero-dawn/horizon-zero-dawn.js';
import { marvelsSpiderManRemastered, marvelsSpiderManRemasteredRoster } from './games/marvels-spider-man-remastered/marvels-spider-man-remastered.js';
import { ninjaGaiden2Black, ninjaGaiden2BlackRoster } from './games/ninja-gaiden-2-black/ninja-gaiden-2-black.js';
import { ninjaGaiden4, ninjaGaiden4Roster } from './games/ninja-gaiden-4/ninja-gaiden-4.js';
import { residentEvil2, residentEvil2Roster } from './games/resident-evil-2/resident-evil-2.js';
import { sekiroShadowsDieTwice, sekiroShadowsDieTwiceRoster } from './games/sekiro-shadows-die-twice/sekiro-shadows-die-twice.js';
import { sifu, sifuRoster } from './games/sifu/sifu.js';
import { splitFiction, splitFictionRoster } from './games/split-fiction/split-fiction.js';
import { theLastOfUsPartI, theLastOfUsPartIRoster } from './games/the-last-of-us-part-i/the-last-of-us-part-i.js';
import { theWitcher3, theWitcher3Roster } from './games/the-witcher-3-wild-hunt/the-witcher-3-wild-hunt.js';
import { spaceMarine2, spaceMarine2Roster } from './games/warhammer-40000-space-marine-2/space-marine-2.js';

export const games = [
  flagship,
  ghostOfTsushima,
  godOfWarRagnarok,
  cyberpunk2077,
  eldenRing,
  devilMayCry5,
  horizonZeroDawn,
  marvelsSpiderManRemastered,
  aPlagueTaleInnocence,
  batmanArkhamKnight,
  sekiroShadowsDieTwice,
  blackMythWukong,
  residentEvil2,
  sifu,
  theWitcher3,
  detroitBecomeHuman,
  theLastOfUsPartI,
  ninjaGaiden4,
  ninjaGaiden2Black,
  spaceMarine2,
  firstLight,
  splitFiction,
  helldivers2,
  assassinsCreed,
  assassinsCreedII,
  assassinsCreedBrotherhood,
  assassinsCreedRevelations,
  assassinsCreedIII,
  assassinsCreedIVBlackFlag,
  assassinsCreedUnity,
  assassinsCreedSyndicate,
];

export const homeFavoriteIds = [
  'phantom-blade-zero',
  'ghost-of-tsushima',
  'god-of-war-ragnarok',
  'cyberpunk-2077',
  'elden-ring',
];

export const rosterMeta = {
  'phantom-blade-zero': {
    protagonist: 'Soul',
    categories: ['Action RPG'],
    accent: '#f18d77',
    secondary: '#d93829',
    // S-GAME media library, combat_ruin4.jpg.
    actionSrc: '/phantom-blade-zero/action.webp',
    idleScale: 2.05,
    idleY: -3,
    idleX: -40,
    actionScale: 2,
    actionY: -7,
    actionX: 44,
  },
  'ghost-of-tsushima': {
    protagonist: 'Jin Sakai',
    categories: ['Action-Adventure', 'Open-World'],
    accent: '#f0b865',
    secondary: '#e85d38',
    // Ghost of Tsushima combat still: https://www.inverse.com/gaming/ghost-of-tsushima-lethal-difficulty-105-update
    actionSrc: '/ghost-of-tsushima/action.webp',
    idleScale: 1.37,
    idleY: -6,
    idleX: 0,
    actionScale: 1.19,
    actionY: -1,
    actionX: 8,
  },
  'god-of-war-ragnarok': {
    protagonist: 'Kratos',
    categories: ['Action-Adventure'],
    accent: '#7cd1f5',
    secondary: '#4b8fe8',
    // PlayStation's Ragnarök product page, section2a-kratos-mobile.
    actionSrc: '/god-of-war-ragnarok/action.webp',
    idleScale: 1,
    idleY: 10,
    idleX: 0,
    actionScale: 1.18,
    actionY: -7,
    actionX: -12,
  },
  'cyberpunk-2077': {
    protagonist: 'V',
    categories: ['Open-World', 'Action RPG'],
    accent: '#fcee0a',
    secondary: '#00e5ff',
    // CD Projekt Red chase screenshot: https://wccftech.com/cyberpunk-2077-new-screenshot-buildings/
    actionSrc: '/cyberpunk-2077/action.webp',
    idleScale: 1.18,
    idleY: 6,
    idleX: 0,
    actionScale: 1.6,
    actionY: -12,
    actionX: -12,
  },
  'elden-ring': {
    protagonist: 'The Tarnished',
    categories: ['Action RPG', 'Open-World'],
    accent: '#e0b04f',
    secondary: '#ffdf85',
    // FromSoftware gameplay still published by Windows Central's Raging Wolf guide.
    actionSrc: '/elden-ring/action.webp',
    idleScale: 1.34,
    idleY: 4,
    idleX: 0,
    actionScale: 2.4,
    actionY: -7,
    actionX: 16,
  },
  'devil-may-cry-5': devilMayCry5Roster,
  'horizon-zero-dawn': horizonZeroDawnRoster,
  'marvels-spider-man-remastered': marvelsSpiderManRemasteredRoster,
  'a-plague-tale-innocence': aPlagueTaleInnocenceRoster,
  'batman-arkham-knight': batmanArkhamKnightRoster,
  'sekiro-shadows-die-twice': sekiroShadowsDieTwiceRoster,
  'black-myth-wukong': blackMythWukongRoster,
  'resident-evil-2': residentEvil2Roster,
  sifu: sifuRoster,
  'detroit-become-human': detroitBecomeHumanRoster,
  [theLastOfUsPartI.id]: theLastOfUsPartIRoster,
  [ninjaGaiden4.id]: ninjaGaiden4Roster,
  [ninjaGaiden2Black.id]: ninjaGaiden2BlackRoster,
  [theWitcher3.id]: theWitcher3Roster,
  [spaceMarine2.id]: spaceMarine2Roster,
  [firstLight.id]: firstLightRoster,
  [splitFiction.id]: splitFictionRoster,
  [helldivers2.id]: helldivers2Roster,
  [assassinsCreed.id]: assassinsCreedRoster,
  [assassinsCreedII.id]: assassinsCreedIIRoster,
  [assassinsCreedBrotherhood.id]: assassinsCreedBrotherhoodRoster,
  [assassinsCreedRevelations.id]: assassinsCreedRevelationsRoster,
  [assassinsCreedIII.id]: assassinsCreedIIIRoster,
  [assassinsCreedIVBlackFlag.id]: assassinsCreedIVBlackFlagRoster,
  [assassinsCreedUnity.id]: assassinsCreedUnityRoster,
  [assassinsCreedSyndicate.id]: assassinsCreedSyndicateRoster,
};

export function getGameBySlug(slug) {
  return games.find(({ id }) => id === slug);
}

export function getGameLayers(game) {
  const map = Object.fromEntries(game.scene.layers.map(({ role, src }) => [role, src]));
  return {
    environment: map.environment,
    subject: map.subject,
    middle: map.middle,
  };
}

export function getRosterMeta(id) {
  return rosterMeta[id] ?? {
    protagonist: id,
    categories: ['Action RPG'],
    accent: '#f18d77',
    secondary: '#ffffff',
    actionSrc: null,
    idleScale: 1.12,
    idleY: 4,
    idleX: 0,
    actionScale: 1.4,
    actionY: -7,
    actionX: 0,
  };
}

export const rosterCategories = ['All', ...new Set(games.flatMap(({ id }) => getRosterMeta(id).categories))];
