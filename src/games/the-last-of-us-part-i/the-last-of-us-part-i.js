const id = 'the-last-of-us-part-i';
const media = `/${id}`;
const official = 'https://www.playstation.com/en-us/games/the-last-of-us-part-i/';
const characters = 'https://www.playstation.com/en-us/the-last-of-us/';
const photoMode = 'https://www.naughtydog.com/blog/the_last_of_us_day_2022_photo_mode_collection';
const capitolSource = 'https://steamcommunity.com/sharedfiles/filedetails/?id=2957567664';

export const theLastOfUsPartI = {
  id,
  title: 'The Last of Us Part I',
  titleArtwork: {
    src: `${media}/title.webp`,
    width: 1280,
    height: 508,
    source: 'https://gmedia.playstation.com/is/image/SIEPDC/the-last-of-us-part-i-logo-01-en-18may22?$native--t$',
  },
  studio: 'Naughty Dog',
  genre: 'Action-Adventure · Survival Horror',
  release: 'September 2, 2022',
  platforms: 'PlayStation 5 · PC',
  tagline: 'Joel takes a job smuggling Ellie out of Boston. It turns into a journey across a country reclaimed by the outbreak.',
  theme: {
    '--canvas': '#111812',
    '--surface': '#263226',
    '--paper': '#f4f0df',
    '--muted': '#c6c7b6',
    '--accent': '#e7ce90',
    '--ink': '#131911',
  },
  scene: {
    atmosphere: 'cordyceps',
    effect: 'cordyceps-bloom',
    layers: [
      // Capitol Building Photo Mode capture by Miguel.
      { role: 'environment', src: `${media}/environment.webp`, depth: 8 },
      // Owner-selected Part II Remastered still: https://www.neowin.net/news/the-last-of-us-part-ii-remastered-pc-system-requirements-and-exclusive-features-announced/
      { role: 'subject', src: `${media}/subject.webp`, depth: 37 },
    ],
  },
  journal: {
    // Naughty Dog Photo Mode collection, 1saiahmercado.
    backdrop: `${media}/journal.webp`,
    artwork: photoMode,
    credit: 'Photo Mode collection · Naughty Dog',
    theme: {
      '--canvas': '#151b14',
      '--surface': '#242d21',
      '--paper': '#eee9d8',
      '--muted': '#c1c3ad',
      '--accent': '#e7ce90',
      '--line': '#c5c8ac42',
    },
  },
  overview: {
    title: 'What the roads left behind',
    description: 'The route west runs through flooded streets, stretches of empty highway, and buildings thick with spores. A working light or a locked door can tell Joel and Ellie as much about a place as the people they meet there.',
  },
  gallery: [
    {
      title: 'The Capitol Building',
      description: 'The State House dome still rises above Boston. Down at street level, weeds have grown through the pavement and abandoned taxis sit in the floodwater.',
      src: `${media}/environment.webp`,
      alt: 'The golden dome of the Massachusetts State House above a flooded street lined with abandoned cars and ivy.',
    },
    {
      title: 'Clickers',
      description: 'Fungal growth has covered their eyes. They hunt by sound, so a bottle against a far wall can clear a route past one.',
      // Naughty Dog Photo Mode collection, coalabr14.
      src: `${media}/world-clicker.webp`,
      alt: 'A Clicker stands in a sunlit clearing among vines and a wooden fence.',
    },
    {
      title: 'The road west',
      description: 'Out past the city, the old highway persists in short stretches. A guardrail and a weathered sign are enough to follow the road where the forest closes in.',
      // Naughty Dog Photo Mode collection, Ryan's third capture.
      src: `${media}/world-road.webp`,
      alt: 'Sunlight breaks through thick pine trees above a deserted road and its metal guardrail.',
    },
    {
      title: 'Through the spores',
      description: 'A flashlight picks up the spores drifting in enclosed rooms. Joel and Tess need their masks. Ellie can breathe the same air.',
      // Naughty Dog Photo Mode collection, gazdous-02.
      src: `${media}/world-spores.webp`,
      alt: 'Survivors in gas masks move through dense spores lit by a blue flashlight beam.',
    },
    {
      title: 'Hunting in winter',
      description: 'Ellie puts her bow to use in the snow. Hunting for food takes her into unfamiliar woods while Joel recovers.',
      // PlayStation product gallery, the-last-of-us-part-i-screenshot-02-en-17may22.
      src: `${media}/world-winter.webp`,
      alt: 'Ellie draws her bow with her face in profile against a grove of snow-covered trees.',
    },
    {
      title: 'The mall after dark',
      description: 'In Left Behind, Riley turns the lights back on at an abandoned mall. For a night, Ellie gets to ride the carousel.',
      // Naughty Dog Photo Mode collection, jgoring90.
      src: `${media}/world-carousel.webp`,
      alt: 'A carousel glows amber in an otherwise dark and overgrown shopping mall.',
    },
  ],
  castTitle: 'The people on the road',
  cast: [
    {
      id: 'joel-miller',
      name: 'Joel Miller',
      role: 'Boston smuggler',
      description: 'Joel knows how to move people and supplies through Boston’s quarantine zone. Taking Ellie across the city starts as a transaction. Staying with her takes him far beyond his usual routes.',
      portrait: `${media}/joel.webp`,
      source: photoMode,
      sourceLabel: 'Naughty Dog · Photo Mode still',
    },
    {
      id: 'david',
      name: 'David',
      role: 'Lakeside settlement leader',
      description: 'David meets Ellie while she is hunting and offers to trade for her deer. The encounter gives her a glimpse of how his settlement has survived the winter and how he keeps control.',
      portrait: `${media}/david.webp`,
      source: characters,
      sourceLabel: 'PlayStation · Cinematic still',
    },
    {
      id: 'ellie-williams',
      name: 'Ellie Williams',
      role: 'Joel’s traveling companion',
      description: 'Ellie grew up inside the quarantine zone. On the road she collects comics, tells bad jokes, and learns to look after herself in a world she knew mostly from stories.',
      portrait: `${media}/ellie.webp`,
      source: official,
      sourceLabel: 'PlayStation · Cinematic still',
    },
    {
      id: 'tess',
      name: 'Tess',
      role: 'Joel’s smuggling partner',
      description: 'Tess negotiates with the Fireflies and leads the way out of the quarantine zone. She sees enough of Ellie’s immunity to insist that Joel keep going.',
      portrait: `${media}/tess.webp`,
      source: characters,
      sourceLabel: 'PlayStation · Cinematic still',
    },
  ],
  trailer: 'https://www.youtube.com/watch?v=R2Ebc_OFeug',
  official,
  artwork: capitolSource,
};

export const theLastOfUsPartIRoster = {
  protagonist: 'Joel Miller',
  categories: ['Action-Adventure', 'Survival Horror', 'Stealth'],
  accent: '#e2c683',
  secondary: '#8d9c72',
  // Joel aiming straight ahead in the owner's supplied image.
  actionSrc: `${media}/action-aiming.webp`,
  idleScale: 1.47,
  idleX: 2,
  idleY: -8,
  actionScale: 1.27,
  actionX: 6,
  actionY: 4,
};
