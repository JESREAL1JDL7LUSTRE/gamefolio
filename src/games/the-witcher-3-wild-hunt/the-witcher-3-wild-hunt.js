const id = 'the-witcher-3-wild-hunt';
const media = `/${id}`;

const official = 'https://www.thewitcher.com/us/en/witcher3';
const coverArt = 'https://www.behance.net/gallery/161207709/The-Witcher-3-Wild-Hunt';

export const theWitcher3 = {
  id,
  title: 'The Witcher 3: Wild Hunt',
  titleLines: ['The Witcher 3', 'Wild Hunt'],
  titleArtwork: {
    src: `${media}/title.webp`,
    width: 600,
    height: 275,
    source: 'https://public.cdn.cdpr.app/thewitcher/website/build/3183913971-f9aa50a4/_next/static/media/en.254u0z4kjq010.png',
  },
  studio: 'CD PROJEKT RED',
  genre: 'Open-world action RPG',
  release: 'May 19, 2015',
  platforms: 'PC, PlayStation, Xbox, Switch',
  tagline: 'Follow Ciri’s trail through a war-torn Continent before the Wild Hunt finds her.',
  theme: {
    '--canvas': '#101715',
    '--surface': '#1b2521',
    '--paper': '#f5e8d3',
    '--muted': '#bdc2b4',
    '--accent': '#edbc7a',
    '--ink': '#101715',
    '--line': '#dcb58052',
  },
  scene: {
    atmosphere: 'witcher-ash',
    effect: 'quen-shield',
    layers: [
      { role: 'environment', src: `${media}/skellige.webp`, depth: 8, source: 'https://www.polygon.com/2015/5/18/8620223/witcher-3-guide-witcher-2-witcher' },
      { role: 'subject', src: `${media}/geralt-cover.webp`, depth: 33, source: coverArt },
    ],
  },
  journal: {
    backdrop: `${media}/journal.webp`,
    artwork: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/ba2c8dfce29d6cca82edb1b69c2479d64cc1db23/ss_ba2c8dfce29d6cca82edb1b69c2479d64cc1db23.1920x1080.jpg',
    credit: 'Scenery by CD PROJEKT RED',
    theme: {
      '--canvas': '#101715',
      '--surface': '#1d2620',
      '--paper': '#f2e6d2',
      '--muted': '#b8b9a5',
      '--accent': '#edbc7a',
      '--line': '#dcb58052',
    },
  },
  overview: {
    title: 'The Continent',
    description: 'The Witcher 3: Wild Hunt is an open-world action RPG about Geralt of Rivia’s search for Ciri. Monster contracts take him off that trail to read tracks and choose an oil or Sign before a fight.',
  },
  gallery: [
    {
      title: 'Velen',
      description: 'War has left villages to fend for themselves. Deep in Crookback Bog, the Crones offer favors with a price.',
      src: `${media}/world-velen.webp`,
      alt: 'Geralt riding toward the viewer through a marsh of bare trees.',
      source: 'https://public.cdn.cdpr.app/thewitcher/website/build/3183913971-f9aa50a4/_next/static/media/3.214jklslg-ajt.jpg',
    },
    {
      title: 'Novigrad',
      description: 'The city’s markets stay busy while the witch hunters force mages into hiding.',
      src: `${media}/world-novigrad.webp`,
      alt: 'Timber storefronts and a crowded street beneath Novigrad’s towers.',
      source: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/78ecbfb8bc64b8e9d4a372f4a8ffa5069e9325d0/ss_78ecbfb8bc64b8e9d4a372f4a8ffa5069e9325d0.1920x1080.jpg',
    },
    {
      title: 'Skellige',
      description: 'Sail between the islands, where clan loyalties shape who will help Geralt track Ciri.',
      src: `${media}/world-skellige.webp`,
      alt: 'A sailboat crosses cold water toward a jagged island.',
      source: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/19c03c2b997d3a393fc629fd42f55ddb4a3d8dd0/ss_19c03c2b997d3a393fc629fd42f55ddb4a3d8dd0.1920x1080.jpg',
    },
    {
      title: 'The wilds',
      description: 'The roads are rarely empty. A wrong turn can bring Geralt face to face with a bear before he reaches the next village.',
      src: `${media}/world-wilds.webp`,
      alt: 'A bear rears up in a clearing surrounded by pines.',
      source: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/bd815be52023e2632855e01d3d7ba813a0b8d1a3/ss_bd815be52023e2632855e01d3d7ba813a0b8d1a3.1920x1080.jpg',
    },
    {
      title: 'Witcher contracts',
      description: 'Read the tracks and consult the bestiary before drawing silver. The right oil or Sign can change the fight.',
      src: `${media}/world-contracts.webp`,
      alt: 'A fiend with massive antlers bares its teeth at dusk.',
      source: 'https://public.cdn.cdpr.app/thewitcher/website/build/3183913971-f9aa50a4/_next/static/media/2.04k2y246bifbw.jpg',
    },
  ],
  castTitle: 'Caught in the Hunt',
  cast: [
    {
      id: 'geralt',
      name: 'Geralt of Rivia',
      role: 'The White Wolf',
      description: 'A monster hunter trained at Kaer Morhen. His search for Ciri keeps drawing him into other people’s troubles, even when he means to stay neutral.',
      portrait: `${media}/geralt.webp`,
      source: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/3a3f430982cc3bccac1633d3ea60a30bf3d1ae9e/ss_3a3f430982cc3bccac1633d3ea60a30bf3d1ae9e.1920x1080.jpg',
    },
    {
      id: 'eredin',
      name: 'Eredin',
      role: 'King of the Wild Hunt',
      description: 'The commander of the spectral riders pursues Ciri for her power to cross between worlds.',
      portrait: `${media}/eredin.webp`,
      source: 'https://staticg.sportskeeda.com/editor/2026/08/a6c97-17879037741246-1920.jpg',
    },
    {
      id: 'ciri',
      name: 'Ciri',
      role: 'Child of the Elder Blood',
      description: 'Geralt’s adopted daughter learned to fight at Kaer Morhen. The power she inherited lets her slip between worlds and gives the Hunt a reason to follow.',
      portrait: `${media}/ciri.webp`,
      source: 'https://public.cdn.cdpr.app/thewitcher/website/build/3183913971-f9aa50a4/_next/static/media/4.1-tl778_sjsgj.jpg',
    },
    {
      id: 'yennefer',
      name: 'Yennefer',
      role: 'Sorceress of Vengerberg',
      description: 'Yennefer helped raise Ciri and follows her trail alongside Geralt. She is willing to test the limits of her magic to find her.',
      portrait: `${media}/yennefer.webp`,
      source: 'https://vimeo.com/496048913',
    },
  ],
  trailer: 'https://www.youtube.com/watch?v=1-l29HlKkXU',
  official,
  artwork: coverArt,
};

export const theWitcher3Roster = {
  protagonist: 'Geralt of Rivia',
  categories: ['Action RPG', 'Open-World'],
  accent: '#edbc7a',
  secondary: '#a64b36',
  // CD PROJEKT RED promotional artwork of Geralt raising his sword.
  actionSource: 'https://public.cdn.cdpr.app/thewitcher/website/build/3183913971-f9aa50a4/_next/static/media/geralt.3pyamgz2q4djj.png',
  actionSrc: `${media}/action.webp`,
  idleScale: 1.06,
  idleX: 1,
  idleY: 2,
  actionScale: 1.23,
  actionX: 3,
  actionY: -6,
};
