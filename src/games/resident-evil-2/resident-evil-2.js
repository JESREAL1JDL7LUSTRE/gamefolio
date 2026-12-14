const id = 'resident-evil-2';
const media = `/${id}`;
const retrospective = 'https://blog.playstation.com/2020/01/24/resident-evil-2-turns-1-capcom-celebrates-the-remakes-first-anniversary/';
const steamAssets = 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/883710';
const station = `${steamAssets}/ss_153bd5afa0b45e74b0242a3805dc29aab9f1685e.1920x1080.jpg`;
const leonAtTheStation = `${steamAssets}/ss_1392581cd29817e44099cf05416b70ffb159c58b.1920x1080.jpg`;
const leonAiming = 'https://live.staticflickr.com/65535/49431270822_dc522a810e_h.jpg';
const tyrantStill = `${media}/mr-x.webp`;

export const residentEvil2 = {
  id,
  title: 'Resident Evil 2',
  titleLines: ['Resident Evil', '2'],
  titleArtwork: { src: `${media}/title.webp`, width: 1280, height: 252, source: `${steamAssets}/logo_2x.png` },
  studio: 'Capcom',
  genre: 'Survival Horror',
  release: 'January 25, 2019',
  platforms: 'PC, PlayStation, Xbox, Nintendo Switch, Apple',
  tagline: 'Leon Kennedy arrives for his first shift and finds Raccoon City in the middle of an outbreak.',
  theme: {
    '--canvas': '#0a1015',
    '--surface': '#141e27',
    '--paper': '#f4f1e9',
    '--muted': '#b3c0cb',
    '--accent': '#ff827d',
    '--ink': '#0b1117',
  },
  scene: {
    atmosphere: 'raccoon-rain',
    effect: 'tyrant-encounter',
    tyrantSrc: tyrantStill,
    layers: [
      { role: 'environment', src: `${media}/environment.webp`, depth: 8, source: 'https://steamcommunity.com/economy/profilebackground/items/883710/8f4030e5e345f51f1c2bacaf410dacb4d4f8bd52.jpg' },
      { role: 'subject', src: `${media}/leon-flashlight.webp`, depth: 37, source: 'Owner-supplied Leon flashlight still' },
    ],
  },
  journal: {
    backdrop: `${media}/world-station.webp`,
    artwork: station,
    credit: 'Raccoon City Police Department · Capcom',
    theme: {
      '--canvas': '#0e151c',
      '--surface': '#19242d',
      '--paper': '#f4f1e9',
      '--muted': '#b6c1ca',
      '--accent': '#ff827d',
      '--line': '#b3c0cb45',
    },
  },
  overview: {
    title: 'After dark in Raccoon City',
    description: 'Resident Evil 2 is a survival horror remake that follows Leon Kennedy and Claire Redfield through Raccoon City’s outbreak. In the police station, scarce supplies and locked doors make every return trip a decision.',
  },
  gallery: [
    {
      title: 'The R.P.D. main hall',
      description: 'Three medallions fit into the goddess statue. Finding them means searching both wings of the station.',
      src: `${media}/world-station.webp`,
      alt: 'The goddess statue and R.P.D. seal in the lamplit main hall.',
      source: station,
    },
    {
      title: 'Raccoon City after the crash',
      description: 'A tanker crash separates Leon and Claire. Both have to find their own way to the precinct.',
      src: `${media}/world-streets.webp`,
      alt: 'Leon looks down the street outside the rain-soaked R.P.D.',
      source: leonAtTheStation,
    },
    {
      title: 'The last officer on duty',
      description: 'Lieutenant Marvin Branagh is wounded when Leon arrives. He still knows the station well enough to point the rookie toward a way out.',
      src: `${media}/world-marvin.webp`,
      alt: 'Marvin Branagh stands in a dark hallway beside an exit sign.',
      source: 'https://live.staticflickr.com/65535/49431270502_2e6e1f91e2_h.jpg',
    },
    {
      title: 'A hallway worth leaving open',
      description: 'A downed zombie can get back up. When ammunition is short, leaving enough room to run past one can keep a route open for the trip back.',
      src: `${media}/world-infected.webp`,
      alt: 'A zombie stares out from a dark corridor.',
      source: `${steamAssets}/ss_2a5d36713b40b27d1b8ed68ddcbf408af76ec1a1.1920x1080.jpg`,
    },
    {
      title: 'The orphanage',
      description: 'For a short stretch, you play as Sherry. Getting through the orphanage depends on finding places to hide.',
      src: `${media}/world-sherry.webp`,
      alt: 'Sherry sits beside a rain-streaked window, her face visible in the glass.',
      source: 'https://live.staticflickr.com/65535/49431270607_11155f3412_h.jpg',
    },
  ],
  castTitle: 'Faces of the outbreak',
  cast: [
    {
      id: 'leon',
      name: 'Leon S. Kennedy',
      role: 'R.P.D. rookie',
      description: 'Leon arrives for his first shift and finds the station in ruins. He keeps looking for survivors as he learns what happened to the city.',
      portrait: `${media}/leon.webp`,
      source: leonAiming,
      sourceLabel: 'Capcom still via PlayStation Blog',
    },
    {
      id: 'mr-x',
      name: 'Mr. X',
      role: 'Umbrella’s Tyrant',
      description: 'The heavy footsteps in the station belong to a figure in a fedora and trench coat. Once he starts searching, even a familiar hallway can become a dead end.',
      portrait: tyrantStill,
      source: 'https://live.staticflickr.com/65535/49430569948_f811347690_h.jpg',
      sourceLabel: 'Capcom still via PlayStation Blog',
    },
    {
      id: 'claire',
      name: 'Claire Redfield',
      role: 'Raccoon City survivor',
      description: 'Claire comes looking for her brother Chris. When she finds Sherry Birkin, getting the girl out of Raccoon City becomes the priority.',
      portrait: `${media}/claire.webp`,
      source: `${steamAssets}/ss_90cc41d4c52d56f5ab26ad64223922a93b60eba6.1920x1080.jpg`,
      sourceLabel: 'Capcom still via Steam',
    },
    {
      id: 'ada',
      name: 'Ada Wong',
      role: 'Undercover operative',
      description: 'Ada follows her own leads into the outbreak. Leon helps her trace a way beneath the city, where her interest in Umbrella becomes harder to explain.',
      portrait: `${media}/ada.webp`,
      source: 'https://live.staticflickr.com/65535/49431271077_50432a1df9_h.jpg',
      sourceLabel: 'Capcom still via PlayStation Blog',
    },
  ],
  trailer: 'https://www.youtube.com/watch?v=xtxJtQa6VSw',
  official: 'https://store.steampowered.com/app/883710/Resident_Evil_2/',
  artwork: retrospective,
};

export const residentEvil2Roster = {
  protagonist: 'Leon S. Kennedy',
  categories: ['Survival Horror', 'Action-Adventure'],
  accent: '#ff827d',
  secondary: '#87b9df',
  // Cut from the Capcom still at leonAiming, published by PlayStation Blog.
  actionSrc: `${media}/action.webp`,
  idleScale: 1.27,
  idleX: 12,
  idleY: -15,
  actionScale: 1.4,
  actionX: 0,
  actionY: -7,
};
