const id = 'a-plague-tale-innocence';
const media = `/${id}`;
const official = 'https://www.focus-entmt.com/en/games/a-plague-tale-innocence/';
const pressKit = 'https://www.terminals.io/games/a-plague-tale-innocence';
const steam = 'https://store.steampowered.com/app/752590/A_Plague_Tale_Innocence/';

export const aPlagueTaleInnocence = {
  id,
  title: 'A Plague Tale: Innocence',
  titleArtwork: {
    src: `${media}/title.webp`,
    width: 1287,
    height: 202,
    source: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/752590/logo_2x.png',
  },
  studio: 'Asobo Studio',
  genre: 'Action-Adventure',
  release: 'May 14, 2019',
  platforms: 'PC · PlayStation · Xbox · Switch (Cloud)',
  tagline: 'In plague-stricken France, Amicia keeps a flame between her little brother and the dark.',
  theme: {
    '--canvas': '#10171b',
    '--surface': '#20282a',
    '--paper': '#f4ebd9',
    '--muted': '#bac2bf',
    '--accent': '#ecc28c',
    '--ink': '#151912',
  },
  scene: {
    atmosphere: 'plague-ash',
    effect: 'firelight',
    layers: [
      { role: 'environment', src: `${media}/environment.webp`, depth: 8 },
      { role: 'middle', src: `${media}/swarm.webp`, depth: 20 },
      { role: 'subject', src: `${media}/subject.webp`, depth: 37 },
    ],
  },
  journal: {
    backdrop: `${media}/journal.webp`,
    artwork: pressKit,
    credit: 'Asobo Studio and Focus Entertainment · Press kit',
    theme: {
      '--canvas': '#1d1b18',
      '--surface': '#302922',
      '--paper': '#f4ebd9',
      '--muted': '#c7b9a5',
      '--accent': '#edbe85',
      '--line': '#e2b78755',
    },
  },
  overview: {
    title: 'Between the fires',
    description: 'A Plague Tale: Innocence is an action-adventure about siblings fleeing the Inquisition in plague-stricken France. Amicia and Hugo use fire to open routes through swarms of rats.',
  },
  gallery: [
    {
      title: 'Beneath the abbey',
      description: 'A torch leaves a small patch of stone clear in a vaulted passage. Moving through it means keeping the light close.',
      src: `${media}/world-vault.webp`,
      alt: 'A small cluster of torchlight under a row of stone arches, with rats crowding the floor around it.',
    },
    {
      title: 'The village',
      description: 'Shuttered houses and white crosses tell Amicia what happened here before she and Hugo meet anyone in the street.',
      src: `${media}/world-village.webp`,
      alt: 'Amicia and Hugo walk hand in hand between stone houses and a wooden cart.',
    },
    {
      title: 'The ravens’ spoils',
      description: 'Broken siege engines loom above the battlefield. In the mud below, fire is the only thing keeping a route clear.',
      src: `${media}/world-battlefield.webp`,
      alt: 'Amicia and Hugo look out across a misty battlefield and an abandoned siege engine.',
    },
    {
      title: 'The old aqueduct',
      description: 'The archways above the forest mark the way through a stretch of countryside that offers the siblings a moment of cover.',
      src: `${media}/world-aqueduct.webp`,
      alt: 'Two figures run under ivy-covered stone arches among tall trees.',
    },
    {
      title: 'A city after dark',
      description: 'Fire at the far end of a street draws the eye. Between Amicia and that light, ruined doorways give her just enough cover to move.',
      src: `${media}/world-night-street.webp`,
      alt: 'A narrow medieval street lined with dark stone houses and lit by orange fires.',
    },
    {
      title: 'Inside the cathedral',
      description: 'The Inquisition’s hunt leads to the cathedral, where a vast chandelier hangs above the floor and the rats mass around the light.',
      src: `${media}/world-cathedral.webp`,
      alt: 'A vast, lit chandelier hangs above the floor of a dark cathedral.',
    },
  ],
  castTitle: 'Those who carry the light',
  cast: [
    {
      id: 'amicia-de-rune',
      name: 'Amicia de Rune',
      role: 'Hugo’s older sister',
      description: 'Amicia knows the woods around her family’s estate and how to use a sling. When the Inquisition comes for Hugo, she has to protect a brother she barely knows.',
      portrait: `${media}/amicia-de-rune.webp`,
      source: steam,
      sourceLabel: 'Focus Entertainment · Trailer still',
    },
    {
      id: 'vitalis-benevent',
      name: 'Vitalis Bénévent',
      role: 'Grand Inquisitor',
      description: 'Vitalis sends the Inquisition after the de Rune family. He believes the secret in Hugo’s blood can grant him power over the plague.',
      portrait: `${media}/vitalis-benevent.webp`,
      source: 'https://www.gamewatcher.com/a-plague-tale-innocence-vitalis-final-boss-fight',
      sourceLabel: 'Asobo cinematic still · GameWatcher',
    },
    {
      id: 'hugo-de-rune',
      name: 'Hugo de Rune',
      role: 'Amicia’s younger brother',
      description: 'Hugo spent most of his childhood inside the family estate. On the road he looks for flowers and asks questions, even as the illness that kept him indoors draws the Inquisition closer.',
      portrait: `${media}/hugo-de-rune.webp`,
      source: steam,
      sourceLabel: 'Focus Entertainment · Gameplay trailer still',
    },
    {
      id: 'melie',
      name: 'Mélie',
      role: 'Thief and guide',
      description: 'Mélie and her twin, Arthur, help the siblings escape from the soldiers’ camp. She knows how to cross it unseen and can open doors nobody else has a key for.',
      portrait: `${media}/melie.webp`,
      source: 'https://www.youtube.com/watch?v=_7Jj_G425yU',
      sourceLabel: 'Focus Entertainment · Gameplay trailer still',
    },
  ],
  trailer: 'https://www.youtube.com/watch?v=gjIb9dQgUF0',
  official,
  artwork: pressKit,
};

export const aPlagueTaleInnocenceRoster = {
  protagonist: 'Amicia de Rune',
  categories: ['Action-Adventure', 'Stealth'],
  accent: '#eab27b',
  secondary: '#8fa9aa',
  // Focus Entertainment’s sling wind-up screenshot, published by SAPO TEK.
  actionSrc: `${media}/action.webp`,
  idleScale: 1.12,
  idleX: 2,
  idleY: 12,
  actionScale: 1.46,
  actionX: -10,
  actionY: 2,
};
