const id = 'split-fiction';
const media = `/${id}`;
const eaOfficial = 'https://www.ea.com/games/split-fiction/split-fiction';
const eaCharacters = 'https://www.ea.com/games/split-fiction/split-fiction/news/who-are-mio-and-zoe';
const eaSideStories = 'https://www.ea.com/games/split-fiction/split-fiction/news/an-introduction-to-side-stories';
const eaLaunch = 'https://www.ea.com/games/split-fiction/split-fiction/news/split-fiction-is-available-now';
const psStore = 'https://www.playstation.com/en-us/games/split-fiction/';
const thumbwarsDarkMio = 'https://thethumbwars.com/split-fiction-how-to-beat-dark-mio/';
const villainsRader = 'https://villains.fandom.com/wiki/J.D._Rader';

export const splitFiction = {
  id,
  title: 'Split Fiction',
  titleLines: ['Split', 'Fiction'],
  titleArtwork: {
    src: `${media}/title.webp`,
    width: 1200,
    height: 240,
    source: psStore,
  },
  studio: 'Hazelight Studios',
  genre: 'Co-op Action-Adventure',
  release: 'March 6, 2025',
  platforms: 'PC · PS5 · Xbox Series X|S · Switch 2',
  tagline: 'Two rival authors—one writing sci-fi, the other fantasy—are trapped inside their own colliding stories.',
  theme: {
    '--canvas': '#090912',
    '--surface': '#121324',
    '--paper': '#f3f4fb',
    '--muted': '#a8b2cc',
    '--accent': '#32e6ff',
    '--ink': '#090912',
  },
  scene: {
    atmosphere: 'split-sparks',
    effect: 'reality-split',
    layers: [
      { role: 'environment', src: `${media}/environment.webp`, depth: 7, source: psStore },
      { role: 'middle', src: `${media}/middle.webp`, depth: 20, source: psStore },
      { role: 'subject', src: `${media}/subject.webp`, depth: 40, source: psStore },
    ],
  },
  journal: {
    backdrop: `${media}/environment.webp`,
    artwork: psStore,
    credit: 'Dual-realm key art · Hazelight Studios / Electronic Arts',
    theme: {
      '--canvas': '#090912',
      '--surface': '#111222',
      '--paper': '#f3f4fb',
      '--muted': '#abb4ce',
      '--accent': '#32e6ff',
      '--line': '#32e6ff36',
    },
  },
  overview: {
    title: 'Two worlds on one screen',
    description: 'Split Fiction is a two-player co-op adventure about sci-fi writer Mio Hudson and fantasy author Zoe Foster escaping a corporate simulation built to steal their ideas. Every chapter flips between neon-lit cyber cities, dragon sanctuaries, and glitched childhood side stories.',
  },
  gallery: [
    {
      title: 'Neon Revenge',
      description: 'Mio’s cyberpunk metropolis pits cyber-ninja blades and gravity-defying wall runs against rain-slicked skyline highways.',
      src: `${media}/world-neon-revenge.webp`,
      alt: 'Mio in a glowing pink cyber suit stands atop a vehicle facing a neon skyline while Zoe wall-runs across a rainy skyscraper.',
      source: eaCharacters,
    },
    {
      title: 'Hopes of Spring',
      description: 'Zoe’s fantasy realm turns cooperative puzzles into shapeshifting transformations—from a towering purple gorilla to a living tree spirit.',
      src: `${media}/world-hopes-of-spring.webp`,
      alt: 'A giant purple-trimmed gorilla and a wooden tree spirit stand in a sunlit mossy forest beside a stream.',
      source: eaCharacters,
    },
    {
      title: 'Rise of the Dragon Realm',
      description: 'Raising twin dragons unlocks high-altitude flights across stone aqueducts, vine-wrapped cliffs, and towering mountain citadels.',
      src: `${media}/world-dragon-realm.webp`,
      alt: 'Mio and Zoe ride red and blue dragons soaring between mossy stone aqueducts and misty mountain peaks.',
      source: eaLaunch,
    },
    {
      title: 'The Hollow & Glitch Rifts',
      description: 'Unstable magenta fractures tear straight through enchanted cabins, pulling both authors across clashing genres.',
      src: `${media}/world-witch-realm.webp`,
      alt: 'Mio and Zoe stand inside a candlelit wooden witch cabin beside a crackling purple dimensional rift.',
      source: eaCharacters,
    },
    {
      title: 'The Core Fracture',
      description: 'Deep inside Rader’s machine, the simulation strips away both worlds into crystalline white geometry as the two stories fuse.',
      src: `${media}/world-final-dawn.webp`,
      alt: 'Mio and Zoe in white high-tech suits face a blinding fractured rift suspended above dark cubic ruins.',
      source: eaLaunch,
    },
    {
      title: 'Side Stories: Collapsing Star',
      description: 'Hidden glitch portals open experimental mini-worlds built from childhood notebooks—including a dying star about to go supernova.',
      src: `${media}/world-side-stories.webp`,
      alt: 'A blazing orange star encased in massive orbital rings glows above sci-fi industrial catwalks under an aurora sky.',
      source: eaSideStories,
    },
  ],
  castTitle: 'Authors, rivals, and shadows',
  cast: [
    {
      id: 'mio-hudson',
      name: 'Mio Hudson',
      role: 'Sci-fi author · Kaja Chan',
      description: 'Guarded, analytical, and fiercely pragmatic, Mio enters Rader Publishing only for the payout to support her ailing father—until her neon worlds collide with Zoe’s.',
      portrait: `${media}/mio-hudson.webp`,
      source: eaCharacters,
      sourceLabel: 'Official EA character portrait',
    },
    {
      id: 'jd-rader',
      name: 'J.D. Rader',
      role: 'Rader Publishing CEO · Ben Turner',
      description: 'The slick founder behind "The Machine" lures unpublished writers with dream contracts while secretly harvesting their imaginations inside his simulation vault.',
      portrait: `${media}/jd-rader-portrait.webp`,
      source: villainsRader,
      sourceLabel: 'Cutscene portrait · Villains Wiki',
    },
    {
      id: 'zoe-foster',
      name: 'Zoe Foster',
      role: 'Fantasy author · Elsie Bennett',
      description: 'Warm, expressive, and endlessly inventive, Zoe brings enchanted forests, dragons, and deep empathy to the chaos—refusing to leave a stranger behind.',
      portrait: `${media}/zoe-foster.webp`,
      source: eaCharacters,
      sourceLabel: 'Official EA character portrait',
    },
    {
      id: 'dark-mio',
      name: 'Dark Mio',
      role: 'Shadow of Isolation · Kaja Chan',
      description: 'Forged inside Mio’s subconscious chapter, this cybernetic doppelgänger embodies her bottled grief and anger—daring Mio to break free of old patterns.',
      portrait: `${media}/dark-mio.webp`,
      source: thumbwarsDarkMio,
      sourceLabel: 'Isolation cutscene still',
    },
  ],
  trailer: 'https://www.youtube.com/watch?v=fcwngWPXQtg',
  official: eaOfficial,
  artwork: psStore,
};

export const splitFictionRoster = {
  protagonist: 'Mio & Zoe',
  categories: ['Co-op Adventure', 'Action-Adventure'],
  accent: '#32e6ff',
  secondary: '#f849b9',
  // Official PlayStation Store Image-Block-01 transparent cutout: Mio wielding her cyber blade beside Zoe and her baby dragon.
  actionSrc: `${media}/action.webp`,
  idleScale: 1.24,
  idleX: 4,
  idleY: -18,
  actionScale: 1.44,
  actionX: 6,
  actionY: -8,
};
