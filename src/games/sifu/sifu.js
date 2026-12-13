import { sifuCast } from './sifu-cast.js';

const id = 'sifu';
const media = `/${id}`;
const official = 'https://www.sifugame.com/';
const playstation = 'https://www.playstation.com/en-us/games/sifu/';
const playstationMedia = 'https://gmedia.playstation.com/is/image/SIEPDC';
const steamMedia = 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2138710';
const sloclapMedia = 'https://cdn.prod.website-files.com/61b314d453c56145299e8a65';
const clubStreet = `${sloclapMedia}/61e19413987e0f0d8dbaa49f_Copie%20de%20Blog%20Post%20Screenshot%201%20-%20Club%20Street.jpg`;

export const sifu = {
  id,
  title: 'Sifu',
  titleLines: ['Sifu'],
  titleArtwork: {
    src: `${media}/title.webp`,
    width: 1100,
    height: 650,
    source: 'https://static.wixstatic.com/media/52b6d0_14cdff923aae43fc90e151edfda4fd83~mv2.png',
  },
  studio: 'Sloclap',
  genre: 'Kung fu beat ’em up',
  release: 'February 8, 2022',
  platforms: 'PC, PlayStation, Xbox, Switch, mobile',
  tagline: 'Five targets. Every time you get back up, you get older.',
  theme: {
    '--canvas': '#180b0a',
    '--surface': '#2b1613',
    '--paper': '#fff2df',
    '--muted': '#d1b4a3',
    '--accent': '#ff9a70',
    '--ink': '#170d0a',
  },
  scene: {
    atmosphere: 'sifu-dust',
    effect: 'sifu-focus',
    layers: [
      {
        role: 'environment',
        src: `${media}/environment.webp`,
        depth: 9,
        source: `${playstationMedia}/sifu-background-01-en-23feb22?wid=2400`,
      },
      {
        role: 'subject',
        src: `${media}/subject.webp`,
        depth: 38,
        source: `${playstationMedia}/sifu-hero-01-en-23feb22?wid=2400`,
      },
    ],
  },
  journal: {
    backdrop: `${media}/world-street.webp`,
    artwork: clubStreet,
    credit: 'Street outside the Club · Sloclap',
    theme: {
      '--canvas': '#eee2ce',
      '--surface': '#e2d0b6',
      '--paper': '#291710',
      '--muted': '#644539',
      '--accent': '#922c21',
      '--line': '#60392d45',
    },
  },
  overview: {
    title: 'The city after dark',
    description: 'The search for the Dawn Group leads through clubs, galleries, and back rooms. Each district has its own rhythm, and every shortcut buys another chance to arrive at the final duel a little younger.',
  },
  gallery: [
    {
      title: 'Outside the Club',
      description: 'A neon sign at the end of a service alley marks the way in.',
      src: `${media}/world-street.webp`,
      alt: 'Pink neon reflected in wet pavement outside the Club.',
      source: clubStreet,
    },
    {
      title: 'The Squats',
      description: 'The trail to Fajar starts in a cramped tenement. The hallway leaves little room to back away.',
      src: `${media}/world-squats.webp`,
      alt: 'The Student faces forward in a narrow green hallway.',
      source: `${playstationMedia}/sifu-screenshot-06-en-06apr21?wid=2400`,
    },
    {
      title: 'The Club',
      description: 'A neon lounge leads deeper into Sean’s territory, where a nightclub gives way to a training hall.',
      src: `${media}/world-club.webp`,
      alt: 'Blue and pink neon illuminates the Club’s lounge.',
      source: `${sloclapMedia}/6216485f747a951d725cec09_Blog-Post-Screenshot-3---Lounge.png`,
    },
    {
      title: 'Sean’s trial',
      description: 'The final test at the Club is a staff duel in the firelight.',
      src: `${media}/world-fire.webp`,
      alt: 'Sean and the Student cross wooden staffs in an amber-lit arena.',
      source: `${steamMedia}/ss_6541bc550e7b1133d123ebce8b0e098dccbe66eb.1920x1080.jpg`,
    },
    {
      title: 'The Museum',
      description: 'Kuroki’s exhibition starts in a bright atrium and ends in a snowbound duel.',
      src: `${media}/world-museum.webp`,
      alt: 'The Student swings a staff beneath the Museum’s glass ceiling.',
      source: `${steamMedia}/ss_4339cd9bf1c40e2de9c19d78f05f07d67d7d45b0.1920x1080.jpg`,
    },
    {
      title: 'The Tower',
      description: 'The fight through Jinfeng’s office tower eventually takes the Student below ground.',
      src: `${media}/world-tower.webp`,
      alt: 'The Student fights in front of the Tower’s sunset-lit windows.',
      source: `${steamMedia}/ss_4455182e41c00ad8f6d5810354263326c7b02d0f.1920x1080.jpg`,
    },
  ],
  castTitle: 'Student and masters',
  cast: sifuCast,
  trailer: 'https://www.youtube.com/watch?v=SK89ZRPJXOE',
  official,
  artwork: playstation,
};

export const sifuRoster = {
  protagonist: 'The Student',
  categories: ["Beat 'em up", 'Action-Adventure'],
  accent: '#ff9a70',
  secondary: '#ca3529',
  // PlayStation's Sifu page banner, sifu-page-banner-desktop-01-en-23feb22.
  actionSrc: `${media}/action.webp`,
  idleScale: 1.31,
  idleX: 0,
  idleY: 3,
  actionScale: 1.58,
  actionX: -23,
  actionY: -14,
};
