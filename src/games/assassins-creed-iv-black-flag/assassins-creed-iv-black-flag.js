const id = 'assassins-creed-iv-black-flag';
const media = `/${id}`;
const official = 'https://www.ubisoft.com/en-us/game/assassins-creed/assassins-creed-4-black-flag';
const steamStore = 'https://store.steampowered.com/app/242050/Assassins_Creed_IV_Black_Flag/';
const wikiBase = 'https://assassinscreed.fandom.com/wiki';

export const assassinsCreedIVBlackFlag = {
  id,
  title: "Assassin's Creed IV: Black Flag",
  titleLines: ["Assassin's Creed IV", 'Black Flag'],
  titleArtwork: {
    src: `${media}/title.webp`,
    width: 1280,
    height: 516,
    source: 'https://commons.wikimedia.org/wiki/File:Assassin%27s_Creed_IV_-_Black_Flag_logo.png',
  },
  studio: 'Ubisoft Montreal',
  genre: 'Action-Adventure',
  release: 'October 29, 2013',
  platforms: 'PC · PS3 · PS4 · Xbox 360 · Xbox One · Switch',
  tagline: 'Sail the Golden Age of Piracy. Command the Jackdaw across reefs, naval broadsides, and Templar waters.',
  theme: {
    '--canvas': '#071316',
    '--surface': '#0e2025',
    '--paper': '#f4f0e4',
    '--muted': '#a7bec0',
    '--accent': '#ebb24d',
    '--ink': '#071316',
  },
  scene: {
    atmosphere: 'caribbean-spray',
    effect: 'broadside-wave',
    layers: [
      { role: 'environment', src: `${media}/environment.webp`, depth: 8, source: `${wikiBase}/West_Indies` },
      { role: 'subject', src: `${media}/subject.webp`, depth: 39, source: `${wikiBase}/Edward_Kenway` },
    ],
  },
  journal: {
    backdrop: `${media}/environment.webp`,
    artwork: steamStore,
    credit: 'West Indies CGI trailers · Digic Pictures / Ubisoft Montreal',
    theme: {
      '--canvas': '#09161a',
      '--surface': '#11252b',
      '--paper': '#f4f0e4',
      '--muted': '#a9c0c2',
      '--accent': '#ebb24d',
      '--line': '#2ec4b63c',
    },
  },
  overview: {
    title: 'The Pirate Republic of Nassau',
    description: 'In 1715, brash Welsh privateer Edward Kenway dons a slain Assassin’s robes for fortune—only to be drawn into the war between Assassins and Templars over the Observatory across Havana, Kingston, and the open Caribbean.',
  },
  gallery: [
    {
      title: 'The Jackdaw Under Sail',
      description: 'Carving across whitecapped Caribbean swells at sunset, Edward’s brig rules every shipping lane.',
      src: `${media}/world-01.webp`,
      alt: 'The Jackdaw sailing swiftly through golden evening waves.',
      source: steamStore,
    },
    {
      title: 'Beneath the Caribbean',
      description: 'Sunken galleons and diving bells hide gold and schematics among sharks and coral reefs.',
      src: `${media}/world-02.webp`,
      alt: 'Underwater view of divers swimming beneath turquoise Caribbean waves and sharks.',
      source: steamStore,
    },
    {
      title: 'Tropic Sunset Anchors',
      description: 'Palm-lined coves and wrecked hulls shelter Nassau’s outlaws between coastal raids.',
      src: `${media}/world-03.webp`,
      alt: 'Edward standing on deck looking toward palm islands and shipwrecks at sunset.',
      source: steamStore,
    },
    {
      title: 'Tempest in Havana',
      description: 'Rain-swept Spanish courtyards turn every patrol into a silent rooftop ambush.',
      src: `${media}/world-04.webp`,
      alt: 'Edward confronting armed soldiers in a pouring Havana street at night.',
      source: steamStore,
    },
    {
      title: 'Naval Broadsides',
      description: 'Twin gun decks tear through enemy frigates before Edward swings across with grappling ropes.',
      src: `${media}/world-05.webp`,
      alt: 'Two tall ships exchanging broadside cannon fire beside an island cliff.',
      source: steamStore,
    },
    {
      title: 'Smoke at the Helm',
      description: 'Standing behind the Jackdaw’s wheel amid burning rigging, Edward commands his crew through the breach.',
      src: `${media}/world-06.webp`,
      alt: 'Edward gripping the Jackdaw helm amidst cannon smoke and billowing sails.',
      source: steamStore,
    },
  ],
  castTitle: 'Captains, Templars, and Quartermasters',
  cast: [
    {
      id: 'edward-kenway',
      name: 'Edward Kenway',
      role: 'Pirate Captain & Assassin · Matt Ryan',
      description: 'Reckless, sharp-tongued, and driven at first by gold alone, Edward learns the true price of freedom across the West Indies.',
      portrait: `${media}/cast-edward-kenway.webp`,
      source: steamStore,
      sourceLabel: 'Official Launch CGI still',
    },
    {
      id: 'woodes-rogers',
      name: 'Woodes Rogers',
      role: 'Governor of the Bahamas & Templar · Shaun Austin-Olsen',
      description: 'Dispatched by the Crown and aligned with Torres’s Templars, Rogers brings pardons and gallows to end the Pirate Republic.',
      portrait: `${media}/cast-woodes-rogers.webp`,
      source: `${wikiBase}/Woodes_Rogers`,
      sourceLabel: 'In-game cutscene · Imagine My Surprise',
    },
    {
      id: 'blackbeard',
      name: 'Blackbeard (Edward Thatch)',
      role: 'Captain of the Queen Anne’s Revenge · Mark Bonnar',
      description: 'Edward’s closest mentor at sea, lighting slow-matches in his beard to strike terror without shedding blood.',
      portrait: `${media}/cast-blackbeard.webp`,
      source: `${wikiBase}/Edward_Thatch`,
      sourceLabel: 'In-game cutscene · Do Not Go Gently',
    },
    {
      id: 'adewale',
      name: 'Adéwalé',
      role: 'Quartermaster of the Jackdaw · Tristan D. Lalla',
      description: 'Escaped from slavery to become Edward’s steady compass—and later a legendary Assassin in Saint-Domingue.',
      portrait: `${media}/cast-adewale.webp`,
      source: `${wikiBase}/Ad%C3%A9wal%C3%A9`,
      sourceLabel: 'In-game cutscene · A Common Enemy',
    },
  ],
  trailer: 'https://www.youtube.com/watch?v=7YnopWO4X_Q',
  official,
  artwork: steamStore,
};

export const assassinsCreedIVBlackFlagRoster = {
  protagonist: 'Edward Kenway',
  categories: ['Action-Adventure', 'Open-World', 'Stealth'],
  accent: '#ebb24d',
  secondary: '#2ec4b6',
  // Official Ubisoft Black Flag promotional frame of Edward Kenway aiming his flintlock pistol.
  actionSrc: `${media}/action-pistols.webp`,
  idleScale: 0.84,
  idleX: 0,
  idleY: -6,
  actionScale: 1.72,
  actionX: -12,
  actionY: -10,
};
