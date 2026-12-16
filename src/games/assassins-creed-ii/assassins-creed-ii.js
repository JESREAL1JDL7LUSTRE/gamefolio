const id = 'assassins-creed-ii';
const media = `/${id}`;
const official = 'https://www.ubisoft.com/en-us/game/assassins-creed/assassins-creed-2';
const steamStore = 'https://store.steampowered.com/app/33230/Assassins_Creed_2/';
const wikiBase = 'https://assassinscreed.fandom.com/wiki';

export const assassinsCreedII = {
  id,
  title: "Assassin's Creed II",
  titleLines: ["Assassin's", 'Creed II'],
  titleArtwork: {
    src: `${media}/title.webp`,
    width: 625,
    height: 297,
    source: steamStore,
  },
  studio: 'Ubisoft Montreal',
  genre: 'Stealth Action-Adventure',
  release: 'November 17, 2009',
  platforms: 'PC · PS3 · PS4 · Xbox 360 · Xbox One · Switch',
  tagline: 'A tale of betrayal and Renaissance vengeance. Rise from Florentine nobleman to Master Assassin Ezio Auditore.',
  theme: {
    '--canvas': '#0d0e15',
    '--surface': '#161724',
    '--paper': '#f4efe4',
    '--muted': '#b5b1a8',
    '--accent': '#e5b762',
    '--ink': '#0d0e15',
  },
  scene: {
    atmosphere: 'venice-sparks',
    effect: 'eagle-dive',
    layers: [
      { role: 'environment', src: `${media}/environment.webp`, depth: 8, source: `${wikiBase}/Florence` },
      { role: 'subject', src: `${media}/subject-ezio.webp`, depth: 40, source: `${wikiBase}/Ezio_Auditore_da_Firenze` },
    ],
  },
  journal: {
    backdrop: `${media}/environment.webp`,
    artwork: steamStore,
    credit: 'E3 2009 Venetian CGI · Digic Pictures / Ubisoft Montreal',
    theme: {
      '--canvas': '#101018',
      '--surface': '#181826',
      '--paper': '#f4efe4',
      '--muted': '#b7b3a9',
      '--accent': '#e5b762',
      '--line': '#e5b76238',
    },
  },
  overview: {
    title: 'Venice & Florence in Shadow',
    description: 'Following the betrayal of the Auditore family in 1476, Ezio Auditore da Firenze dons his father’s Assassin robes across Florence, Monteriggioni, and Carnevale Venice—mastering dual hidden blades and Leonardo da Vinci’s secret inventions.',
  },
  gallery: [
    {
      title: 'Florence Rooftop Gardens',
      description: 'Across red-tiled Tuscan gables and wooden hay carts, Ezio masters urban free-running over his home city.',
      src: `${media}/world-01.webp`,
      alt: 'Sunlight across terraced red rooftops and stone palazzos in Renaissance Florence.',
      source: `${wikiBase}/Florence`,
    },
    {
      title: 'Ponte Vecchio at Dusk',
      description: 'Goldsmith stalls crown the triple-arched stone bridge spanning the Arno river under evening light.',
      src: `${media}/world-02.webp`,
      alt: 'Architectural vista of the arched Ponte Vecchio bridge over the Arno River.',
      source: `${wikiBase}/Ponte_Vecchio`,
    },
    {
      title: 'Venice Palazzo Courtyard',
      description: 'Open marble arcades and balcony walkways form vertical stealth arenas across the Lagoon.',
      src: `${media}/world-03.webp`,
      alt: 'Sunlit stone colonnade courtyard inside a Venetian palazzo.',
      source: `${wikiBase}/Venice`,
    },
    {
      title: 'Above Italian Spires',
      description: 'From bell towers and watchpoints, Ezio synchronizes neighborhoods swarming with Borgia patrollers.',
      src: `${media}/world-04.webp`,
      alt: 'Ezio perched high on a rooftop ledge overlooking a sunlit Renaissance city.',
      source: steamStore,
    },
    {
      title: 'The Leap into Shadow',
      description: 'Pursued across steep gables, Assassins plunge straight from cathedral ridges into alleys below.',
      src: `${media}/world-05.webp`,
      alt: 'Ezio leaping diagonally from a terracotta rooftop over crowded streets.',
      source: steamStore,
    },
    {
      title: 'Venetian Canal Ambush',
      description: 'Double hidden blades and rooftop acrobatics turn Venice’s gondolas and bridges into killing ground.',
      src: `${media}/world-06.webp`,
      alt: 'Ezio assassinating patrolling guards along a narrow Venetian bridge and canal.',
      source: steamStore,
    },
  ],
  castTitle: 'Bloodlines of the Renaissance',
  cast: [
    {
      id: 'ezio-auditore',
      name: 'Ezio Auditore da Firenze',
      role: 'Florentine Assassin · Roger Craig Smith',
      description: 'Driven by his family’s execution, Ezio grows from reckless youth into the Italian Brotherhood’s deadliest blade.',
      portrait: `${media}/cast-ezio.webp`,
      source: steamStore,
      sourceLabel: 'Official E3 2009 CGI still',
    },
    {
      id: 'rodrigo-borgia',
      name: 'Rodrigo Borgia',
      role: 'Grand Master & Pope Alexander VI · Manuel Tadros',
      description: 'Mastermind of the Pazzi and Barbarigo plots, Rodrigo seizes the Papal Staff to unlock the Vault beneath Rome.',
      portrait: `${media}/cast-rodrigo-borgia.webp`,
      source: `${wikiBase}/Rodrigo_Borgia`,
      sourceLabel: 'Sistine Chapel cutscene',
    },
    {
      id: 'leonardo-da-vinci',
      name: 'Leonardo da Vinci',
      role: 'Renaissance Polymath & Ally · Carlos Ferro',
      description: 'Ezio’s steadfast friend in Florence and Venice, translating Altaïr’s Codex into dual blades, poison, and flight.',
      portrait: `${media}/cast-leonardo-da-vinci.webp`,
      source: `${wikiBase}/Leonardo_da_Vinci`,
      sourceLabel: 'In-game workshop cutscene',
    },
    {
      id: 'mario-auditore',
      name: 'Mario Auditore',
      role: 'Condottiero of Monteriggioni · Fred Tatasciore',
      description: 'Ezio’s battle-hardened uncle who trains him in combat and shelters the Auditore family behind Monteriggioni’s walls.',
      portrait: `${media}/cast-mario-auditore.webp`,
      source: `${wikiBase}/Mario_Auditore`,
      sourceLabel: 'Auditore Sanctuary cutscene',
    },
  ],
  trailer: 'https://www.youtube.com/watch?v=o9SnkVFFGZ4',
  official,
  artwork: steamStore,
};

export const assassinsCreedIIRoster = {
  protagonist: 'Ezio Auditore',
  categories: ['Stealth', 'Action-Adventure', 'Open-World'],
  accent: '#e5b762',
  secondary: '#b8322a',
  // Official Ubisoft Steam key art of Ezio holding a noble target with extended Hidden Blade.
  actionSrc: `${media}/action-blade.webp`,
  idleScale: 1.12,
  idleX: 0,
  idleY: -6,
  actionScale: 2.05,
  actionX: -10,
  actionY: -14,
};
