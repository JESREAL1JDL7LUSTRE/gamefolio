const id = 'assassins-creed-iii';
const media = `/${id}`;
const official = 'https://www.ubisoft.com/en-us/game/assassins-creed/assassins-creed-3';
const steamStore = 'https://store.steampowered.com/app/208480/Assassins_Creed_III/';
const wikiBase = 'https://assassinscreed.fandom.com/wiki';

export const assassinsCreedIII = {
  id,
  title: "Assassin's Creed III",
  titleLines: ["Assassin's", 'Creed III'],
  titleArtwork: {
    src: `${media}/title.webp`,
    width: 1276,
    height: 950,
    source: 'https://commons.wikimedia.org/wiki/File:Assassin%27s_Creed_III.png',
  },
  studio: 'Ubisoft Montreal',
  genre: 'Action-Adventure',
  release: 'October 30, 2012',
  platforms: 'PC · PS3 · PS4 · Xbox 360 · Xbox One · Switch',
  tagline: 'Ignite the American Revolution. Strike from winter canopies and gunpowder smoke as Ratonhnhaké:ton.',
  theme: {
    '--canvas': '#0b1118',
    '--surface': '#131d29',
    '--paper': '#eff3f8',
    '--muted': '#aebacc',
    '--accent': '#d94136',
    '--ink': '#0b1118',
  },
  scene: {
    atmosphere: 'frontier-snow',
    effect: 'tomahawk-cleave',
    layers: [
      { role: 'environment', src: `${media}/environment.webp`, depth: 8, source: `${wikiBase}/Boston` },
      { role: 'subject', src: `${media}/subject-connor-hd.webp`, depth: 39, source: 'https://www.creativeuncut.com/gallery-21/art/ac3-connor-poster.jpg' },
    ],
  },
  journal: {
    backdrop: `${media}/environment.webp`,
    artwork: steamStore,
    credit: 'E3 2012 Bunker Hill CGI · Digic Pictures / Ubisoft Montreal',
    theme: {
      '--canvas': '#0d141d',
      '--surface': '#15202e',
      '--paper': '#eff3f8',
      '--muted': '#b2bfd1',
      '--accent': '#d94136',
      '--line': '#8cb8de3b',
    },
  },
  overview: {
    title: 'The American Frontier, 1775',
    description: 'Born to a Kanien’kehá:ka mother and Templar father, Ratonhnhaké:ton—called Connor—takes up the Assassin Tomahawk to defend his people’s land amid the battles of Lexington, Bunker Hill, and Yorktown.',
  },
  gallery: [
    {
      title: 'Boarding on High Seas',
      description: 'Connor swings across splintering yardarms as grappling hooks lock colonial frigates in cannon smoke.',
      src: `${media}/world-01.webp`,
      alt: 'Colonial naval boarding battle beneath towering masts and rigging.',
      source: steamStore,
    },
    {
      title: 'Hunter of the Canopy',
      description: 'From high pine limbs and cliff ledges, Connor stalks Redcoat patrols with bow and rope dart.',
      src: `${media}/world-02.webp`,
      alt: 'Connor crouched on a high branch drawing his bow over a sunlit valley.',
      source: steamStore,
    },
    {
      title: 'Frontier Leap of Faith',
      description: 'High above forested gorges and autumn rivers, Connor plunges into the untamed wilderness.',
      src: `${media}/world-03.webp`,
      alt: 'Connor performing a mid-air Leap of Faith over pine forests and mountain peaks.',
      source: steamStore,
    },
    {
      title: 'Colonial Harbour Town',
      description: 'Cobblestone waterfront streets pulse with townsfolk, merchants, and British patrols.',
      src: `${media}/world-04.webp`,
      alt: 'Connor walking incognito through a bustling Colonial harbor street.',
      source: steamStore,
    },
    {
      title: 'Ambush in the Alleys',
      description: 'Tomahawk and Hidden Blade clash against bayonets inside brick Revolutionary streets.',
      src: `${media}/world-05.webp`,
      alt: 'Connor lunging mid-street with his Tomahawk against armed Redcoats.',
      source: steamStore,
    },
    {
      title: 'The Aquila at Davenport',
      description: 'Anchored beneath the pine cliffs of Homestead Bay awaits the Colonial Brotherhood’s brig.',
      src: `${media}/world-06.webp`,
      alt: 'The tall ship Aquila anchored calmly inside Homestead Bay.',
      source: `${wikiBase}/Aquila`,
    },
  ],
  castTitle: 'Bloodlines of the Revolution',
  cast: [
    {
      id: 'connor',
      name: 'Connor (Ratonhnhaké:ton)',
      role: 'Colonial Assassin · Noah Watts',
      description: 'Torn between Kanien’kehá:ka heritage and the Colonial Brotherhood, Connor fights every battle at personal cost.',
      portrait: `${media}/cast-connor.webp`,
      source: steamStore,
      sourceLabel: 'E3 2012 Digic CGI frame',
    },
    {
      id: 'haytham-kenway',
      name: 'Haytham Kenway',
      role: 'Colonial Templar Grand Master · Adrian Hough',
      description: 'Cultured, ruthless, and Connor’s own estranged father, Haytham believes order can only be forged through Templar rule.',
      portrait: `${media}/cast-haytham-kenway.webp`,
      source: `${wikiBase}/Haytham_Kenway`,
      sourceLabel: 'In-game cutscene · Alternate Methods',
    },
    {
      id: 'charles-lee',
      name: 'Charles Lee',
      role: 'Templar General · Neil Napier',
      description: 'Ambitious, bitter, and sworn enemy of Connor since childhood, Lee seeks control of the Continental Army itself.',
      portrait: `${media}/cast-charles-lee.webp`,
      source: `${wikiBase}/Charles_Lee`,
      sourceLabel: 'In-game cutscene · Braddock Expedition',
    },
    {
      id: 'achilles-davenport',
      name: 'Achilles Davenport',
      role: 'Former Colonial Mentor · Roger Aaron Brown',
      description: 'Broken by the collapse of the Colonial Brotherhood, Achilles trains Connor at the Davenport Homestead as his final pupil.',
      portrait: `${media}/cast-achilles-davenport.webp`,
      source: `${wikiBase}/Achilles_Davenport`,
      sourceLabel: 'In-game cutscene · Davenport Homestead',
    },
  ],
  trailer: 'https://www.youtube.com/watch?v=-GvAsInb2RI',
  official,
  artwork: steamStore,
};

export const assassinsCreedIIIRoster = {
  protagonist: 'Connor',
  categories: ['Action-Adventure', 'Stealth', 'Open-World'],
  accent: '#d94136',
  secondary: '#8cb8de',
  // Official Ubisoft AC III promotional render of Connor mid-air with raised Tomahawk.
  actionSrc: `${media}/action.webp`,
  idleScale: 1.36,
  idleX: -4,
  idleY: -8,
  actionScale: 1.24,
  actionX: 2,
  actionY: -10,
};
