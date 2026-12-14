const id = 'ninja-gaiden-4';
const media = `/${id}`;
const official = 'https://teamninja-studio.com/ng4/us/';
const outline = `${official}outline/`;
const officialArt = 'https://teamninja-studio.com/ng4/assets/img/';
const enemyArt = 'https://www.platinumgames.com/official-blog/article/13925';

const variants = [
  {
    id: 'ryu',
    protagonist: 'Ryu Hayabusa',
    idleSrc: `${media}/subject.webp`,
    idleSource: `${officialArt}ss_02.jpg`,
    // The action cutout comes from the submitted Ryu sword-closeup still.
    actionSrc: `${media}/action.webp`,
    accent: '#a3caff',
    secondary: '#5e7cf3',
    idleScale: 1.18,
    idleX: 2,
    idleY: 5,
    actionScale: 1.72,
    actionX: -16,
    actionY: -15,
  },
  {
    id: 'yakumo',
    protagonist: 'Yakumo',
    idleSrc: `${media}/subject-yakumo-rear.webp`,
    // Both cutouts come from the submitted Yakumo images.
    actionSrc: `${media}/action-yakumo.webp`,
    accent: '#ff8a99',
    secondary: '#ec2145',
    idleScale: 1.35,
    idleX: 16,
    idleY: 7,
    actionScale: 1.64,
    actionX: -13,
    actionY: -19,
  },
];
const intervalMs = 4000;

export const ninjaGaiden4 = {
  id,
  title: 'Ninja Gaiden 4',
  titleArtwork: {
    src: `${media}/title.webp`,
    width: 683,
    height: 194,
    source: `${officialArt}kv_logo.png`,
  },
  studio: 'Team Ninja & PlatinumGames',
  genre: 'Hack and Slash',
  release: 'October 21, 2025',
  platforms: 'PC · PS5 · Xbox Series X|S',
  tagline: 'In a Tokyo drowning in miasma, Yakumo sets out to break the Dark Dragon’s seal. Ryu Hayabusa stands in his way.',
  theme: {
    '--canvas': '#090d17',
    '--surface': '#101a2a',
    '--paper': '#f3f6fd',
    '--muted': '#b4bfd4',
    '--accent': '#99c8ff',
    '--ink': '#090d17',
  },
  scene: {
    atmosphere: 'miasma-rain',
    effect: 'ninja-duel',
    layers: [
      { role: 'environment', src: `${media}/environment.webp`, source: `${officialArt}ss_08.jpg`, depth: 8 },
      { role: 'middle', src: `${media}/lightning.webp`, source: `${officialArt}ss_02.jpg`, depth: 24 },
      { role: 'subject', src: variants[0].idleSrc, source: variants[0].idleSource, depth: 38 },
    ],
    subjectCycle: {
      intervalMs,
      subjects: variants.map(({ id, protagonist, idleSrc, idleSource }) => (
        { id, name: protagonist, src: idleSrc, source: idleSource }
      )),
    },
    // The upward pair uses the matching Team Ninja dlc_kv.jpg key art.
    duel: {
      backdrop: `${media}/journal.webp`,
      down: { ryu: `${media}/duel-down-ryu.webp`, yakumo: `${media}/duel-down-yakumo.webp` },
      up: { ryu: `${media}/duel-up-ryu.webp`, yakumo: `${media}/duel-up-yakumo.webp` },
    },
  },
  journal: {
    backdrop: `${media}/journal.webp`,
    artwork: `${officialArt}ss_03.jpg`,
    credit: 'Tokyo skyline screenshot · Team Ninja',
    theme: {
      '--canvas': '#090d17',
      '--surface': '#101a2a',
      '--paper': '#f3f6fd',
      '--muted': '#aebbd1',
      '--accent': '#99c8ff',
      '--line': '#a1c4fd40',
    },
  },
  overview: {
    title: 'Tokyo under the Dragon',
    description: 'Ninja Gaiden 4 is a hack-and-slash game that follows the ninja Yakumo through a near-future Tokyo beset by the Dark Dragon. Yakumo’s Bloodraven Form changes his weapon attacks while it drains his Bloodbind Gauge.',
  },
  gallery: [
    {
      title: 'Sky City Tokyo',
      description: 'The Divine Dragon Order patrols a skyline where fiends materialize in the rain.',
      src: `${media}/environment.webp`,
      source: `${officialArt}ss_08.jpg`,
      alt: 'A rain-slicked Sky City walkway beneath neon signs and looming towers',
    },
    {
      title: 'Fuuhaku Sanctum',
      description: 'The tengu guard shrines to the god of raging winds in the mountains outside Tokyo.',
      src: `${media}/world-02.webp`,
      source: `${officialArt}outline_ss02.jpg`,
      alt: 'A bridge crosses a misty ravine between mountain shrines',
    },
    {
      title: 'Drowned District',
      description: 'The lights of a former entertainment district still shine as floodwater rises around its abandoned clubs.',
      src: `${media}/world-03.webp`,
      source: `${officialArt}outline_ss03.jpg`,
      alt: 'A glowing Disco in Tokyo sign casts pink light over a fight in the flooded district',
    },
    {
      title: 'Dragon’s Maw',
      description: 'The Order’s headquarters defends its bright, sterile halls with layers of security and armed troops.',
      src: `${media}/world-04.webp`,
      source: `${officialArt}outline_ss04.jpg`,
      alt: 'An armed squad confronts Yakumo inside a bright military corridor',
    },
    {
      title: 'Bloodraven Form',
      description: 'Yakumo uses blood to change the shape of his weapons and break through an enemy’s guard.',
      src: `${media}/world-05.webp`,
      source: `${officialArt}ss_01.jpg`,
      alt: 'A battle on wet pavement lights up with blue energy',
    },
  ],
  castTitle: 'The Raven and the Dragon',
  cast: [
    {
      id: 'yakumo',
      name: 'Yakumo',
      role: 'Raven Clan prodigy',
      description: 'Sent to kill Seori, Yakumo learns what connects his clan to the Dark Dragon and sets out to break the seal himself.',
      portrait: `${media}/cast-yakumo.webp`,
      source: `${officialArt}ss_10.jpg`,
      sourceLabel: 'Team Ninja screenshot',
    },
    {
      id: 'ryu',
      name: 'Ryu Hayabusa',
      role: 'The Super Ninja',
      description: 'The legendary heir of the Dragon Lineage moves to stop Yakumo from opening the seal. He is also playable in his own chapters.',
      portrait: `${media}/cast-ryu.webp`,
      source: `${officialArt}ss_02.jpg`,
      sourceLabel: 'Team Ninja screenshot',
    },
    {
      id: 'kagachi',
      name: 'Kagachi',
      role: 'Supreme Commander, Divine Dragon Order',
      description: 'Kagachi commands the troops that control Tokyo’s streets. He has a connection to Ryu and an army at his disposal.',
      portrait: `${media}/cast-kagachi.webp`,
      source: enemyArt,
      sourceLabel: 'PlatinumGames dev blog',
    },
    {
      id: 'seori',
      name: 'Seori',
      role: 'Priestess of the Dark Dragon',
      description: 'Seori sealed the Dark Dragon away. When Yakumo finds her in captivity, she recognizes his clan and proposes an alliance.',
      portrait: `${media}/cast-seori-hd.webp`,
      source: 'https://cdn.cloudflare.steamstatic.com/steamcommunity/public/images/items/2627260/546430efc367b0e6b8ffff0cfe2b27abed559091.jpg',
      sourceLabel: 'Steam trading card artwork',
    },
  ],
  trailer: 'https://www.youtube.com/watch?v=GA70JV2dCMM',
  official,
  artwork: outline,
};

export const ninjaGaiden4Roster = {
  ...variants[0],
  categories: ['Hack and Slash'],
  cycle: { intervalMs, variants },
};
