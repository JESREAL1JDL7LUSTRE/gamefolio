const id = 'assassins-creed-syndicate';
const media = `/${id}`;
const official = 'https://www.ubisoft.com/en-us/game/assassins-creed/assassins-creed-syndicate';
const steamStore = 'https://store.steampowered.com/app/368500/Assassins_Creed_Syndicate/';
const wikiBase = 'https://assassinscreed.fandom.com/wiki';

const variants = [
  {
    id: 'jacob',
    protagonist: 'Jacob Frye',
    idleSrc: `${media}/subject-jacob-hat.webp`,
    idleSource: `${wikiBase}/Jacob_Frye`,
    // Official Ubisoft Syndicate promotional render of hooded Jacob Frye with kukri & cane.
    actionSrc: `${media}/action-jacob.webp`,
    accent: '#e2a44c',
    secondary: '#b84232',
    idleScale: 0.83,
    idleX: 0,
    idleY: -6,
    actionScale: 1.08,
    actionX: 0,
    actionY: -10,
  },
  {
    id: 'evie',
    protagonist: 'Evie Frye',
    idleSrc: `${media}/subject-evie-hood.webp`,
    idleSource: `${wikiBase}/Evie_Frye`,
    // Official Ubisoft Syndicate promotional key art of Evie Frye crouching on a stone lion with cane & pistol.
    actionSrc: `${media}/action-evie.webp`,
    accent: '#45b884',
    secondary: '#e2a44c',
    idleScale: 0.92,
    idleX: -4,
    idleY: -6,
    actionScale: 1.14,
    actionX: 4,
    actionY: -8,
  },
];
const intervalMs = 4000;

export const assassinsCreedSyndicate = {
  id,
  title: "Assassin's Creed Syndicate",
  titleLines: ["Assassin's Creed", 'Syndicate'],
  titleArtwork: {
    src: `${media}/title.webp`,
    width: 1256,
    height: 546,
    source: steamStore,
  },
  studio: 'Ubisoft Quebec',
  genre: 'Stealth Action-Adventure',
  release: 'October 23, 2015',
  platforms: 'PC · PS4 · Xbox One',
  tagline: 'Take back Victorian London from Templar industry—two twin Assassins, one street gang, one Rope Launcher.',
  theme: {
    '--canvas': '#100e0d',
    '--surface': '#1b1715',
    '--paper': '#f4efe7',
    '--muted': '#bdb5aa',
    '--accent': '#e2a44c',
    '--ink': '#100e0d',
  },
  scene: {
    atmosphere: 'london-soot',
    effect: 'rope-launcher',
    layers: [
      { role: 'environment', src: `${media}/environment.webp`, depth: 8, source: `${wikiBase}/London` },
      { role: 'subject', src: variants[0].idleSrc, depth: 39, source: variants[0].idleSource },
    ],
    subjectCycle: {
      intervalMs,
      subjects: variants.map(({ id: vid, protagonist, idleSrc, idleSource }) => ({
        id: vid,
        name: protagonist,
        src: idleSrc,
        source: idleSource,
      })),
    },
  },
  journal: {
    backdrop: `${media}/environment.webp`,
    artwork: steamStore,
    credit: 'Victorian London trailers · Ubisoft Quebec',
    theme: {
      '--canvas': '#141210',
      '--surface': '#201c19',
      '--paper': '#f4efe7',
      '--muted': '#bfb7ac',
      '--accent': '#e2a44c',
      '--line': '#e2a44c38',
    },
  },
  overview: {
    title: 'London, 1868',
    description: 'At the height of the Industrial Revolution, twin Assassins Jacob and Evie Frye arrive in London to break Crawford Starrick’s monopoly—rallying the Rooks syndicate across coal-choked rail yards, Westminster rooftops, and Thames barges.',
  },
  gallery: [
    {
      title: 'Iron Viaducts & Coal Smoke',
      description: 'Steam locomotives thunder above London brick warehouses while factory chimneys blot the sky.',
      src: `${media}/world-01.webp`,
      alt: 'Steam train crossing an iron railway viaduct above misty London warehouses.',
      source: steamStore,
    },
    {
      title: 'Starrick’s Inferno',
      description: 'Blazing foundries and underground workshops expose the brutal cost of Templar industry.',
      src: `${media}/world-02.webp`,
      alt: 'Jacob Frye striding out of an erupting industrial factory blaze.',
      source: steamStore,
    },
    {
      title: 'The Rooks Take the Streets',
      description: 'Brass knuckles, cane-swords, and swift street brawls overturn Blighter control district by district.',
      src: `${media}/world-03.webp`,
      alt: 'Evie Frye striking a Blighter gang member beside a horse-drawn carriage.',
      source: steamStore,
    },
    {
      title: 'The Gauntlet & Rope Launcher',
      description: 'A wrist-mounted zip-line fires across avenues in seconds, turning London’s wide boulevards vertical.',
      src: `${media}/world-04.webp`,
      alt: 'Sunlit London railway terminal hall where Jacob and Evie stand ready.',
      source: steamStore,
    },
    {
      title: 'Carriages Through Cobblestones',
      description: 'High-speed carriage pursuits weave through crowded gaslit streets and river bridges.',
      src: `${media}/world-05.webp`,
      alt: 'A black horse-drawn carriage racing down sunlit Victorian cobblestones.',
      source: steamStore,
    },
    {
      title: 'Twin Assassins in Action',
      description: 'Jacob leads street warfare head-on while Evie hunts down the Shroud of Eden through shadow.',
      src: `${media}/world-06.webp`,
      alt: 'Jacob fighting atop a speeding carriage with London tenements behind him.',
      source: steamStore,
    },
  ],
  castTitle: 'Twins, Templars, and Allies',
  cast: [
    {
      id: 'jacob-frye',
      name: 'Jacob Frye',
      role: 'Leader of the Rooks · Paul Amos',
      description: 'Brash, charismatic, and always spoiling for a fight, Jacob builds the Rooks gang to dismantle Starrick’s street power.',
      portrait: `${media}/cast-jacob.webp`,
      source: steamStore,
      sourceLabel: 'In-game train carriage cutscene',
    },
    {
      id: 'crawford-starrick',
      name: 'Crawford Starrick',
      role: 'British Templar Grand Master · Kris Holden-Ried',
      description: 'Industrialist magnate behind London’s banks, rails, and slums, ruling the Empire from his gilded office.',
      portrait: `${media}/cast-starrick.webp`,
      source: `${wikiBase}/Crawford_Starrick`,
      sourceLabel: 'In-game cutscene · End of the Line',
    },
    {
      id: 'evie-frye',
      name: 'Evie Frye',
      role: 'Master of Stealth · Victoria Atkin',
      description: 'Disciplined, scholarly, and devoted to the Creed, Evie races Starrick’s agents to secure the Shroud of Eden.',
      portrait: `${media}/cast-evie.webp`,
      source: steamStore,
      sourceLabel: 'In-game cutscene · PC Launch trailer',
    },
    {
      id: 'henry-green',
      name: 'Henry Green (Jayadeep Mir)',
      role: 'London Bureau Assassin · Jaz Deol',
      description: 'Son of Indian Assassin Arbaaz Mir, Henry operates London’s Brotherhood network and arms the Frye twins with the Rope Launcher.',
      portrait: `${media}/cast-henry-green.webp`,
      source: `${wikiBase}/Henry_Green`,
      sourceLabel: 'In-game cutscene · Somewhere That’s Green',
    },
  ],
  trailer: 'https://www.youtube.com/watch?v=USwkJtDkg2g',
  official,
  artwork: steamStore,
};

export const assassinsCreedSyndicateRoster = {
  ...variants[0],
  categories: ['Stealth', 'Action-Adventure', 'Open-World'],
  cycle: { intervalMs, variants },
};
