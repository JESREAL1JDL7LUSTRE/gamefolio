const id = 'ninja-gaiden-2-black';
const media = `/${id}`;
const official = 'https://teamninja-studio.com/ng2black/us/';
const press = 'https://teamninja-studio.com/ng2black/assets/img/';
const battleArt = `${press}top_kv_image.jpg`;
const shot = (number) => `${press}common_ss_${number}.jpg`;
const playstation = 'https://www.playstation.com/en-us/games/ninja-gaiden-2-black/';

export const ninjaGaiden2Black = {
  id,
  title: 'Ninja Gaiden 2 Black',
  titleArtwork: {
    src: `${media}/title.webp`,
    width: 773,
    height: 553,
    source: `${press}top_kv_logo.png`,
  },
  studio: 'Team Ninja',
  genre: 'Hack and Slash',
  release: 'January 23, 2025',
  platforms: 'PC · PS5 · Xbox Series X|S',
  tagline: 'Ryu Hayabusa pursues the Black Spider Clan and the Greater Fiends after they steal the Demon Statue from his village.',
  theme: {
    '--canvas': '#0c141f',
    '--surface': '#152231',
    '--paper': '#edf3f9',
    '--muted': '#b8c7d5',
    '--accent': '#b2d3ec',
    '--ink': '#0c141f',
  },
  scene: {
    atmosphere: 'essence',
    effect: 'essence-burst',
    layers: [
      { role: 'environment', src: `${media}/environment.webp`, source: battleArt, depth: 8 },
      { role: 'subject', src: `${media}/subject.webp`, source: battleArt, depth: 38 },
    ],
  },
  journal: {
    backdrop: `${media}/environment.webp`,
    artwork: battleArt,
    credit: 'Battlefield key art · Team Ninja',
    theme: {
      '--canvas': '#0c141f',
      '--surface': '#152231',
      '--paper': '#edf3f9',
      '--muted': '#b8c7d5',
      '--accent': '#b2d3ec',
      '--line': '#b2d3ec40',
    },
  },
  overview: {
    title: 'In pursuit of the Demon Statue',
    description: 'The hunt starts in Sky City Tokyo and takes Ryu across the world. Team Ninja rebuilt the stages, characters, and lighting in Unreal Engine 5 for Black. Momiji, Ayane, and Rachel have playable chapters of their own.',
  },
  gallery: [
    {
      title: 'Black Spider Clan',
      description: 'The rival clan helps steal the Demon Statue. Its ninjas attack in groups and close in while Ryu is occupied.',
      src: `${media}/world-black-spider.webp`,
      source: shot('08'),
      alt: 'Ryu takes on a group of ninjas in a stone courtyard',
    },
    {
      title: 'Obliteration Technique',
      description: 'Ryu can finish a wounded enemy with an Obliteration Technique. Leaving that enemy alive gives it a chance to counterattack.',
      src: `${media}/world-obliteration.webp`,
      source: shot('07'),
      alt: 'Ryu strikes through a burst of sparks and debris on a forest path',
    },
    {
      title: 'Ninpo',
      description: 'Ninpo gives Ryu a way to break out when enemies crowd him. The Art of the Inferno sends fire into the group.',
      src: `${media}/world-ninpo.webp`,
      source: shot('06'),
      alt: 'Ryu braces as a flash of fire lights up a large fiend',
    },
    {
      title: 'Rooftop Duels',
      description: 'High above the street, walls and narrow platforms change how far Ryu can dash or retreat between swings.',
      src: `${media}/world-rooftops.webp`,
      source: shot('09'),
      alt: 'Ryu faces a towering opponent on a rooftop at night',
    },
    {
      title: 'Greater Fiends',
      description: 'The stolen statue helps Elizébet revive the rulers of the fiends. Each poses a different threat, including Alexei’s command of lightning.',
      src: `${media}/world-greater-fiends.webp`,
      source: shot('01'),
      alt: 'Alexei raises a hand as blue energy lights his face and armor',
    },
  ],
  locations: [
    {
      title: 'Sky City Tokyo',
      description: 'Pagoda roofs and wooden walkways sit high above the neon streets. The Black Spider Clan ambushes Ryu near Muramasa’s shop.',
      src: `${media}/location-sky-city.webp`,
      alt: 'A moonlit pagoda stands over a city of blue skyscrapers',
      source: 'https://www.windowscentral.com/gaming/ninja-gaiden-2-black-has-shadow-dropped-onto-xbox-and-xbox-game-pass',
      sourceLabel: 'Windows Central',
    },
    {
      title: 'Hayabusa Village',
      description: 'The trail leads to the Castle of the Dragon, where Joe Hayabusa defends the Demon Statue as the castle burns.',
      src: `${media}/location-hayabusa.webp`,
      alt: 'Joe Hayabusa raises his sword in a firelit room',
      source: 'https://www.gfinityesports.com/article/ninja-gaiden-2-black-how-to-complete-chapter-2',
      sourceLabel: 'Gfinity Esports',
    },
    {
      title: 'The Aqua Capital',
      description: 'Canals divide the city above ground. In the flooded passageways below, Ryu has to cross open water to reach the Water Dragon.',
      src: `${media}/location-aqua-capital.webp`,
      alt: 'Blue water fills an old chamber with stone arches and columns',
      source: 'https://www.gfinityesports.com/article/ninja-gaiden-2-black-how-to-complete-chapter-6',
      sourceLabel: 'Gfinity Esports',
    },
  ],
  castTitle: 'The Dragon Lineage',
  cast: [
    {
      id: 'ryu',
      name: 'Ryu Hayabusa',
      role: 'Heir to the Dragon Sword',
      description: 'Ryu follows the stolen Demon Statue out of Japan to stop the fiends from bringing back the Archfiend.',
      // The portrait uses the remaster still supplied with the entry.
      portrait: `${media}/cast-ryu.webp`,
      source: official,
      sourceLabel: 'Team Ninja game page',
    },
    {
      id: 'elizebet',
      name: 'Elizébet',
      role: 'Ruler of Blood',
      description: 'The queen of the Greater Fiends works with the Black Spider Clan to steal the Demon Statue and revive the Archfiend.',
      portrait: `${media}/cast-elizebet.webp`,
      source: shot('10'),
      sourceLabel: 'Team Ninja cinematic still',
    },
    {
      id: 'momiji',
      name: 'Momiji',
      role: 'Dragon Shrine Maiden',
      description: 'A guardian of the Hayabusa village, Momiji takes up her naginata and sets out to rescue a child taken by fiends.',
      portrait: `${media}/cast-momiji.webp`,
      source: shot('11'),
      sourceLabel: 'Team Ninja cinematic still',
    },
    {
      id: 'ayane',
      name: 'Ayane',
      role: 'Mugen Tenshin ninja',
      description: 'Ayane brings Ryu the Eye of the Dragon. Her own chapter follows her through the City of Water, where she fights with twin short swords.',
      portrait: `${media}/cast-ayane.webp`,
      source: shot('13'),
      sourceLabel: 'Team Ninja game still',
    },
  ],
  trailer: 'https://www.youtube.com/watch?v=MFjWCZIVZDw',
  official,
  artwork: playstation,
};

export const ninjaGaiden2BlackRoster = {
  protagonist: 'Ryu Hayabusa',
  categories: ['Hack and Slash', 'Action-Adventure'],
  accent: '#b5d9ef',
  secondary: '#ad303c',
  // PlayStation’s higher-resolution version of the supplied hover pose.
  actionSrc: `${media}/action.webp`,
  idleScale: 1.2,
  idleX: 12,
  idleY: 10,
  actionScale: 1.55,
  actionX: -21,
  actionY: 2,
};
