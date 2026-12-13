const id = 'horizon-zero-dawn';
const media = `/${id}`;
const official = 'https://www.playstation.com/en-us/games/horizon-zero-dawn/';

export const horizonZeroDawn = {
  id,
  title: 'Horizon Zero Dawn',
  titleArtwork: {
    src: `${media}/title.webp`,
    width: 1093,
    height: 315,
    source: 'https://www.mobygames.com/game/84338/horizon-zero-dawn/promo/group-23004/image-228578/',
  },
  studio: 'Guerrilla Games',
  genre: 'Action RPG',
  release: 'February 28, 2017',
  platforms: 'PC · PS5 · PS4',
  tagline: 'Earth is no longer ours. Hunt colossal machines across a reclaimed frontier and uncover the buried truth of Project Zero Dawn.',
  theme: {
    '--canvas': '#071114',
    '--surface': '#0e1d22',
    '--paper': '#f1efe6',
    '--muted': '#9eb7ba',
    '--accent': '#34e0f7',
    '--ink': '#071114',
  },
  scene: {
    atmosphere: 'focus',
    effect: 'focus-pulse',
    layers: [
      { role: 'environment', src: `${media}/environment.webp`, depth: 8 },
      { role: 'middle', src: `${media}/middle.webp`, depth: 19 },
      { role: 'subject', src: `${media}/subject.webp`, depth: 38 },
    ],
  },
  journal: {
    backdrop: `${media}/journal.webp`,
    artwork: 'https://horizon.fandom.com/wiki/File:Cauldron_concept_art.jpg',
    credit: 'Cauldron entrance concept art · Guerrilla Games',
    theme: {
      '--canvas': '#071114',
      '--surface': '#0e1d22',
      '--paper': '#f1efe6',
      '--muted': '#9eb7ba',
      '--accent': '#34e0f7',
      '--line': '#34e0f730',
    },
  },
  overview: {
    title: 'A World Reclaimed by Steel and Wilds',
    description: 'Tribes forage in the shadow of rusting skyscrapers while animalistic machines roam mountain passes and red-rock canyons. Armed with an ancient Focus earpiece and an override spear, Aloy tracks the Derangement from the Sacred Lands to the sun-spired capital of Meridian.',
  },
  gallery: [
    {
      title: 'The Nora Sacred Lands',
      description: 'Snow-crowned peaks, mist-wrapped alpine lakes, and timbered outposts mark the borderlands where Aloy grew up an outcast.',
      src: `${media}/world-01.webp`,
      alt: 'Aloy rides an overridden Strider along a wildflower trail overlooking a misty alpine lake and jagged snowy peaks',
    },
    {
      title: 'Relics of the Old World',
      description: 'Collapsed skyscrapers and skeletal steel girders rise out of quiet wetlands, waiting for Aloy’s Focus to read their buried logs.',
      src: `${media}/world-02.webp`,
      alt: 'Aloy stands in tall marsh grass beneath towering rusted steel ruins overgrown with vines and moss',
    },
    {
      title: 'Titan of the Frontier',
      description: 'Every apex machine is a walking arsenal; tear off disc launchers and expose glowing weak points to turn its weapons against it.',
      src: `${media}/world-03.webp`,
      alt: 'Mounted on a Strider amid sunlit desert brush, Aloy confronts a towering Thunderjaw silhouetted against a steep mesa',
    },
    {
      title: 'Meridian, Jewel of the Sundom',
      description: 'Aqueducts, elevators, and terraced sandstone palaces crown the mesas while the black Spire pierces the eastern sky.',
      src: `${media}/world-04.webp`,
      alt: 'Panoramic view of Meridian perched atop sheer red-rock cliffs and stone bridges with the dark Spire rising beyond',
    },
    {
      title: 'Markets of the Carja',
      description: 'Beneath woven crimson awnings, traders, Oseram smiths, and Vanguard guards gather from every corner of the Sundom.',
      src: `${media}/world-05.webp`,
      alt: 'Aloy walks past a Carja Vanguard guard through a sunlit Meridian marketplace hung with banners and canopies',
    },
    {
      title: 'Spear & Override',
      description: 'Subterranean Cauldrons unlock override codes that let Aloy turn hostile machines into mounts or clash head-on in frozen wilds.',
      src: `${media}/world-06.webp`,
      alt: 'Dressed in Banuk winter furs, Aloy levels her blue-lit override spear against a massive Frostclaw on reflective ice',
    },
  ],
  castTitle: 'Hunters, Seers & Zealots',
  cast: [
    {
      id: 'aloy',
      name: 'Aloy',
      role: 'Outcast hunter of the Nora tribe',
      description: 'Shunned from birth without a mother, Aloy trains relentlessly to win the Proving, only to uncover an Old World legacy that places Earth’s survival on her shoulders.',
      portrait: `${media}/aloy.webp`,
      source: 'https://horizon.fandom.com/wiki/Aloy',
      sourceLabel: 'Cutscene frame',
    },
    {
      id: 'helis',
      name: 'Helis',
      role: 'Terror of the Sun and Eclipse warlord',
      description: 'Fanatically devoted to the Shadow Carja and the buried AI HADES, Helis leads a masked army of cultists and corrupted machines to burn Meridian to ash.',
      portrait: `${media}/helis.webp`,
      source: 'https://horizon.fandom.com/wiki/Helis',
      sourceLabel: 'Cutscene frame',
    },
    {
      id: 'sylens',
      name: 'Sylens',
      role: 'Wandering scholar of Old World secrets',
      description: 'Cloaked in Banuk cables and driven by cold curiosity, Sylens speaks through Aloy’s Focus to steer her toward forbidden archives, while guarding motives of his own.',
      portrait: `${media}/sylens.webp`,
      source: 'https://horizon.fandom.com/wiki/Sylens',
      sourceLabel: 'Cutscene frame',
    },
    {
      id: 'rost',
      name: 'Rost',
      role: 'Silent Nora outcast and guardian',
      description: 'Bound by Nora law never to enter the tribe’s walls, Rost raises Aloy in the wilds and teaches her every hunt, trap, and hard truth needed to survive.',
      portrait: `${media}/rost.webp`,
      source: 'https://horizon.fandom.com/wiki/Rost',
      sourceLabel: 'Cutscene frame',
    },
  ],
  trailer: 'https://www.youtube.com/watch?v=wzx96gYA8ek',
  official,
  artwork: official,
};

export const horizonZeroDawnRoster = {
  protagonist: 'Aloy',
  categories: ['Action RPG', 'Open-World'],
  accent: '#34e0f7',
  secondary: '#ef8b38',
  // Supplied Horizon Zero Dawn Aloy bow-drawn screenshot cutout.
  actionSrc: `${media}/action.webp`,
  idleScale: 1.24,
  idleX: 2,
  idleY: 2,
  actionScale: 1.95,
  actionX: 4,
  actionY: -22,
};
