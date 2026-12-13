const id = 'detroit-become-human';
const media = `/${id}`;
const official = 'https://www.quanticdream.com/en/detroit-become-human';
const screenshotGallery = 'https://www.quanticdream.com/en/media-view-all/detroit-become-human-screenshots-b0ec77ac34ef6';
const steamTrailer = 'https://store.steampowered.com/app/1222140/Detroit_Become_Human/';
const skylineSource = 'https://www.gamereactor.eu/quantic-dream-reveals-why-they-chose-detroit/';

export const detroitBecomeHuman = {
  id,
  title: 'Detroit: Become Human',
  titleArtwork: {
    src: `${media}/title.webp`,
    width: 603,
    height: 160,
    source: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1222140/logo.png',
  },
  studio: 'Quantic Dream',
  genre: 'Narrative adventure',
  release: 'May 25, 2018',
  platforms: 'PC · PS4',
  tagline: 'Detroit, 2038. A rooftop standoff is Connor’s first case. Every clue changes what he can do next.',
  theme: {
    '--canvas': '#080f19',
    '--surface': '#101d2b',
    '--paper': '#f1f7ff',
    '--muted': '#abbfd1',
    '--accent': '#84deff',
    '--ink': '#071019',
  },
  scene: {
    atmosphere: 'detroit-signals',
    effect: 'evidence-scan',
    layers: [
      { role: 'environment', src: `${media}/environment.webp`, depth: 8, source: skylineSource },
      { role: 'subject', src: `${media}/subject.webp`, depth: 36, source: screenshotGallery },
    ],
  },
  journal: {
    backdrop: `${media}/environment.webp`,
    artwork: skylineSource,
    credit: 'Detroit skyline artwork by Quantic Dream',
    theme: {
      '--canvas': '#0a121d',
      '--surface': '#142231',
      '--paper': '#edf6ff',
      '--muted': '#adbed1',
      '--accent': '#84deff',
      '--line': '#84deff3d',
    },
  },
  overview: {
    title: 'Detroit after dark',
    description: 'CyberLife androids work in homes, clubs, and streets across the city. As reports of deviancy spread, Connor’s investigations turn small observations into choices that can alter what happens in later chapters.',
  },
  gallery: [
    {
      title: 'Detroit, 2038',
      description: 'CyberLife’s towers rise above a city where android labor has become part of everyday life.',
      src: `${media}/environment.webp`,
      alt: 'Blue-lit towers fill the Detroit skyline beneath a dark sky',
      source: skylineSource,
    },
    {
      title: 'At the crime scene',
      description: 'Connor can scan a room for details that people miss, then reconstruct what happened before the police arrived.',
      src: `${media}/investigation.webp`,
      alt: 'Police lights reflect across a wet Detroit street at night',
      source: steamTrailer,
    },
    {
      title: 'The Eden Club',
      description: 'Connor pieces together a trail through the club by reviewing what its androids saw.',
      src: `${media}/eden.webp`,
      alt: 'Magenta light spills across the glass android displays in the Eden Club',
      source: steamTrailer,
    },
    {
      title: 'Capitol Park',
      description: 'A CyberLife storefront becomes a target for Markus. What he does in the square shapes the message the city sees.',
      src: `${media}/march.webp`,
      alt: 'Markus faces forward beneath blue holograms and the illuminated letters at Capitol Park',
      source: screenshotGallery,
    },
    {
      title: 'Chloe at the menu',
      description: 'The android who greets you at the main menu notices how the story is going and sometimes has a question of her own.',
      src: `${media}/chloe.webp`,
      alt: 'Chloe looks directly ahead against a bright pale blue background',
      source: screenshotGallery,
    },
  ],
  castTitle: 'Lives in Detroit',
  cast: [
    {
      id: 'connor',
      name: 'Connor',
      role: 'RK800 investigator',
      description: 'CyberLife builds Connor to investigate deviant androids. He can reconstruct a crime scene from scraps of evidence, but the people he meets complicate orders that once seemed simple.',
      portrait: `${media}/connor.webp`,
      source: screenshotGallery,
      sourceLabel: 'Quantic Dream screenshot',
    },
    {
      id: 'hank',
      name: 'Hank Anderson',
      role: 'Detroit police lieutenant',
      description: 'The lieutenant assigned to work with Connor would prefer to investigate without an android partner. His trust depends on what Connor does when a case takes an unexpected turn.',
      portrait: `${media}/hank.webp`,
      source: screenshotGallery,
      sourceLabel: 'Quantic Dream screenshot',
    },
    {
      id: 'markus',
      name: 'Markus',
      role: 'Jericho leader',
      description: 'After escaping the junkyard, Markus finds refuge among runaway androids. His choices shape what Jericho demands of Detroit and how the city responds.',
      portrait: `${media}/markus-jericho.webp`,
      source: 'https://www.imdb.com/title/tt5158314/characters/nm0930898/',
      sourceLabel: 'Markus promotional still',
    },
    {
      id: 'kara',
      name: 'Kara',
      role: 'AX400 domestic android',
      description: 'Kara looks after Alice in Todd Williams’s home. When the house becomes unsafe, she takes Alice with her and looks for somewhere they can live without being found.',
      portrait: `${media}/kara.webp`,
      source: screenshotGallery,
      sourceLabel: 'Quantic Dream screenshot',
    },
  ],
  trailer: 'https://www.youtube.com/watch?v=XnM8DOqO4DM',
  official,
  artwork: screenshotGallery,
};

export const detroitBecomeHumanRoster = {
  protagonist: 'Connor',
  categories: ['Narrative Adventure'],
  accent: '#84deff',
  secondary: '#386da0',
  // Connor aiming, cropped from the reference supplied by the owner.
  actionSrc: `${media}/aiming/action.webp`,
  idleScale: 1.06,
  idleX: 0,
  idleY: -12,
  actionScale: 1.12,
  actionX: 0,
  actionY: 4,
};
