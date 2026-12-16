const id = 'assassins-creed-unity';
const media = `/${id}`;
const official = 'https://www.ubisoft.com/en-us/game/assassins-creed/assassins-creed-unity';
const steamStore = 'https://store.steampowered.com/app/289650/Assassins_Creed_Unity/';
const wikiBase = 'https://assassinscreed.fandom.com/wiki';

export const assassinsCreedUnity = {
  id,
  title: "Assassin's Creed Unity",
  titleLines: ["Assassin's Creed", 'Unity'],
  titleArtwork: {
    src: `${media}/title.webp`,
    width: 1800,
    height: 776,
    source: 'https://commons.wikimedia.org/wiki/File:Assassin%E2%80%99s_Creed_Unity_logo.png',
  },
  studio: 'Ubisoft Montreal',
  genre: 'Stealth Action-Adventure',
  release: 'November 11, 2014',
  platforms: 'PC · PS4 · Xbox One',
  tagline: 'Paris burns in 1789. Unmask the Templar Grand Master inside the Revolution as Arno Dorian.',
  theme: {
    '--canvas': '#0b0e18',
    '--surface': '#131829',
    '--paper': '#f4f2ec',
    '--muted': '#aeb6cc',
    '--accent': '#e04444',
    '--ink': '#0b0e18',
  },
  scene: {
    atmosphere: 'paris-embers',
    effect: 'phantom-blade',
    layers: [
      { role: 'environment', src: `${media}/environment.webp`, depth: 8, source: `${wikiBase}/Paris` },
      { role: 'subject', src: `${media}/subject.webp`, depth: 40, source: `${wikiBase}/Arno_Dorian` },
    ],
  },
  journal: {
    backdrop: `${media}/environment.webp`,
    artwork: steamStore,
    credit: 'E3 2014 World Premiere CGI · Digic Pictures / Ubisoft Montreal',
    theme: {
      '--canvas': '#0e111b',
      '--surface': '#161b2c',
      '--paper': '#f4f2ec',
      '--muted': '#b2bad0',
      '--accent': '#e04444',
      '--line': '#4a80e83b',
    },
  },
  overview: {
    title: 'Paris in Revolution',
    description: 'Set against the storming of the Bastille and the Reign of Terror, Assassin’s Creed Unity follows Arno Dorian’s hunt for the men who murdered his adoptive father—unleashing the wrist-mounted Phantom Blade across seamless Parisian interiors and co-op Brotherhood strikes.',
  },
  gallery: [
    {
      title: 'Storming the Bastille',
      description: 'Revolutionaries and hooded Assassins surge through gunpowder haze against the fortress walls.',
      src: `${media}/world-01.webp`,
      alt: 'Crowd of Parisian citizens and Assassins rushing forward through dense smoke.',
      source: steamStore,
    },
    {
      title: 'Spires of Notre-Dame',
      description: 'Gothic flying buttresses rise over smoke-drenched Paris as eagles circle the cathedral.',
      src: `${media}/world-02.webp`,
      alt: 'Notre-Dame Cathedral towers silhouetted against sunlit morning clouds.',
      source: steamStore,
    },
    {
      title: 'City on the Brink',
      description: 'From Palais-Royal to the Seine, thousands crowd the avenues below Paris’s rooftops.',
      src: `${media}/world-03.webp`,
      alt: 'An eagle soaring across Parisian rooftops above a packed street square.',
      source: steamStore,
    },
    {
      title: 'The Phantom Blade',
      description: 'Combining a concealed blade with a spring-loaded crossbow, Arno strikes silently from range.',
      src: `${media}/world-04.webp`,
      alt: 'Close-up of Arno extending the wrist-mounted Phantom Blade.',
      source: steamStore,
    },
    {
      title: 'The Four-Assassin Brotherhood',
      description: 'Standing shoulder to shoulder atop palace ramparts, the French Brotherhood moves as one.',
      src: `${media}/world-05.webp`,
      alt: 'Four hooded Assassins silhouetted together on a Paris rooftop at dusk.',
      source: steamStore,
    },
    {
      title: 'The Guillotine Scaffold',
      description: 'At Place de la Révolution, Templar plots play out beside the scaffold’s falling blade.',
      src: `${media}/world-06.webp`,
      alt: 'Arno approaching the guillotine scaffold guarded by revolutionary officers.',
      source: `${wikiBase}/Fran%C3%A7ois-Thomas_Germain`,
    },
  ],
  castTitle: 'Conspirators of 1789',
  cast: [
    {
      id: 'arno-dorian',
      name: 'Arno Victor Dorian',
      role: 'French Brotherhood Assassin · Dan Jeannotte',
      description: 'Haunted by François de la Serre’s murder, Arno joins the Parisian Brotherhood to seek redemption and protect Élise.',
      portrait: `${media}/cast-arno.webp`,
      source: `${wikiBase}/Arno_Dorian`,
      sourceLabel: 'In-game Tuileries cutscene',
    },
    {
      id: 'francois-thomas-germain',
      name: 'François-Thomas Germain',
      role: 'Templar Sage Grand Master · Julian Casey',
      description: 'Master silversmith and secret architect of the Terror, Germain engineers the Revolution to purge the old Templar Rite.',
      portrait: `${media}/cast-germain.webp`,
      source: `${wikiBase}/Fran%C3%A7ois-Thomas_Germain`,
      sourceLabel: 'In-game cutscene · The Silversmith',
    },
    {
      id: 'elise-de-la-serre',
      name: 'Élise de la Serre',
      role: 'Templar Heiress & Arno’s Ally · Catherine Bérubé',
      description: 'Fierce, relentless, and sworn to avenge her father, Élise bridges the Templar-Assassin divide alongside Arno.',
      portrait: `${media}/cast-elise.webp`,
      source: `${wikiBase}/%C3%89lise_de_la_Serre`,
      sourceLabel: 'In-game cutscene · The Temple',
    },
    {
      id: 'pierre-bellec',
      name: 'Pierre Bellec',
      role: 'Master Assassin Mentor · Anthony Lemke',
      description: 'A veteran soldier who recruits Arno in the Bastille—whose fanatical devotion to purity turns mentor into rival.',
      portrait: `${media}/cast-bellec.webp`,
      source: `${wikiBase}/Pierre_Bellec`,
      sourceLabel: 'In-game cutscene · Sainte-Chapelle',
    },
  ],
  trailer: 'https://www.youtube.com/watch?v=UL11MyWoP0U',
  official,
  artwork: steamStore,
};

export const assassinsCreedUnityRoster = {
  protagonist: 'Arno Dorian',
  categories: ['Stealth', 'Action-Adventure', 'Open-World'],
  accent: '#e04444',
  secondary: '#4a80e8',
  // Official Ubisoft Unity Master Assassin promo art of Arno lunging with a rapier.
  actionSrc: `${media}/action.webp`,
  idleScale: 0.84,
  idleX: 0,
  idleY: -6,
  actionScale: 1.80,
  actionX: 34,
  actionY: -10,
};
