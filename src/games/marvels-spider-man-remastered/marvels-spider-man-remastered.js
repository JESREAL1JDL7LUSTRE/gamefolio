const id = 'marvels-spider-man-remastered';
const media = `/${id}`;
const official = 'https://www.playstation.com/en-us/games/marvels-spider-man-remastered/';
const screenshots = `${official}pc/`;
const photoMode = 'https://club.gamersky.com/activity/497493?club=68';
const story = 'https://blog.playstation.com/archive/2017/10/30/kingpin-miles-morales-and-mary-jane-watson-star-in-new-ps4-trailer-for-marvels-spider-man';

export const marvelsSpiderManRemastered = {
  id,
  title: 'Marvel’s Spider-Man Remastered',
  titleArtwork: {
    src: `${media}/title.webp`,
    width: 1288,
    height: 721,
    source: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1817070/logo_2x.png',
  },
  studio: 'Insomniac Games',
  genre: 'Action-Adventure',
  release: 'Nov 2020 (PS5) · Aug 2022 (PC)',
  platforms: 'PS5 · PC',
  tagline: 'Eight years behind the mask, and New York still keeps Peter Parker on his toes.',
  theme: {
    '--canvas': '#0c1421',
    '--surface': '#172538',
    '--paper': '#f5f0e7',
    '--muted': '#a9b9ca',
    '--accent': '#ff746c',
    '--ink': '#0c1421',
  },
  scene: {
    atmosphere: 'manhattan',
    effect: 'web-swing',
    layers: [
      { role: 'environment', src: `${media}/environment.webp`, depth: 7 },
      { role: 'middle', src: `${media}/rooftop.webp`, depth: 17 },
      { role: 'subject', src: `${media}/subject.webp`, depth: 36 },
    ],
  },
  journal: {
    backdrop: `${media}/journal.webp`,
    artwork: photoMode,
    credit: 'Manhattan at night · GamerSky Photo Mode gallery',
    theme: {
      '--canvas': '#0c1421',
      '--surface': '#162437',
      '--paper': '#f5f0e7',
      '--muted': '#a9b9ca',
      '--accent': '#ff867a',
      '--line': '#b9cfed45',
    },
  },
  overview: {
    title: 'Above the avenues',
    description: 'Marvel’s Spider-Man Remastered is an action-adventure game about an experienced Peter Parker protecting New York City. Web swings and wall runs let Peter take the rooftop route across Manhattan or dive between buildings to pick up speed.',
  },
  gallery: [
    {
      title: 'Between the towers',
      description: 'Drop below the roofline to pick up speed, then let go of the web at the top of the arc to clear the next block.',
      src: `${media}/world-rooftops.webp`,
      alt: 'Spider-Man swings past Manhattan rooftops, a white web trailing behind him.',
    },
    {
      title: 'Times Square',
      description: 'Billboards turn the streets into a channel of light. Traffic moves below while Peter takes the high route.',
      src: `${media}/world-times-square.webp`,
      alt: 'Spider-Man swings over traffic on a wet street beneath Times Square’s lit billboards.',
    },
    {
      title: 'Grand Central Terminal',
      description: 'The Demons take over the station. Mary Jane slips through the concourse while Peter picks off guards from above.',
      src: `${media}/world-grand-central.webp`,
      alt: 'Spider-Man rushes an Inner Demon inside Grand Central Terminal.',
    },
    {
      title: 'Above Central Park',
      description: 'The tree canopy breaks up Manhattan’s street grid. Climb the towers at its edge for a view across the park.',
      src: `${media}/world-central-park.webp`,
      alt: 'Spider-Man clings to a glass tower overlooking Central Park in autumn.',
    },
    {
      title: 'A fight above the street',
      description: 'Pull an enemy into the air to make space, then use webs and gadgets to keep the rest of the crowd at a distance.',
      src: `${media}/world-air-combat.webp`,
      alt: 'Spider-Man lunges toward Tombstone in midair with sparks flying around them.',
    },
  ],
  castTitle: 'Behind the headlines',
  cast: [
    {
      id: 'peter-parker',
      name: 'Peter Parker',
      role: 'Spider-Man',
      description: 'Years of practice make the swinging look easy. The harder part is keeping a job and showing up for the people who count on him.',
      portrait: `${media}/peter-parker.webp`,
      source: screenshots,
      sourceLabel: 'PlayStation · PC screenshots',
    },
    {
      id: 'otto-octavius',
      name: 'Otto Octavius',
      role: 'Peter’s mentor · Doctor Octopus',
      description: 'Peter helps Otto build prosthetic limbs in a small research lab. As Otto pushes the work further, his grudge against Norman Osborn draws them into a fight neither can walk away from.',
      portrait: `${media}/otto-octavius.webp`,
      source: 'https://makaimuranotami.livedoor.blog/archives/77193780.html',
      sourceLabel: 'Insomniac cinematic still · Playthrough capture',
    },
    {
      id: 'mary-jane-watson',
      name: 'Mary Jane Watson',
      role: 'Daily Bugle reporter',
      description: 'MJ follows the story into places Peter can’t swing through. Her reporting connects the Demons, the city’s private security force, and the secrets inside Oscorp.',
      portrait: `${media}/mary-jane-watson.webp`,
      source: story,
      sourceLabel: 'Insomniac story trailer · PlayStation Blog',
    },
    {
      id: 'may-parker',
      name: 'May Parker',
      role: 'F.E.A.S.T. volunteer',
      description: 'At the F.E.A.S.T. shelter, Aunt May knows who needs a meal, a place to stay, or a familiar face. It’s where Peter sees another way to look after the city.',
      portrait: `${media}/may-parker.webp`,
      source: story,
      sourceLabel: 'Insomniac story trailer · PlayStation Blog',
    },
  ],
  trailer: 'https://www.youtube.com/watch?v=Tsf5Wjb1uAM',
  official,
  artwork: screenshots,
};

export const marvelsSpiderManRemasteredRoster = {
  protagonist: 'Peter Parker',
  categories: ['Action-Adventure', 'Open-World'],
  accent: '#ff7169',
  secondary: '#87c9ff',
  // Insomniac’s Remastered cover art on the official PlayStation PC page, cut from its red backdrop.
  actionSrc: `${media}/action.webp`,
  idleScale: 1.22,
  idleX: 1,
  idleY: -3,
  actionScale: 1.6,
  actionX: 0,
  actionY: -8,
};
