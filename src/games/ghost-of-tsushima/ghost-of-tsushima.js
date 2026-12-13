const id = 'ghost-of-tsushima';
const media = `/${id}`;
const official = 'https://www.playstation.com/en-us/games/ghost-of-tsushima/';

export const ghostOfTsushima = {
  id,
  title: 'Ghost of Tsushima',
  titleArtwork: {
    src: `${media}/title.webp`,
    width: 674,
    height: 194,
    source: 'https://www.techradar.com/news/ghost-of-tsushima',
  },
  originalTitle: 'ゴースト・オブ・ツシマ',
  originalTitleLang: 'ja',
  studio: 'Sucker Punch Productions',
  genre: 'Open-world action-adventure',
  release: 'July 17, 2020',
  platforms: 'PS4 · PS5 and PC (Director’s Cut)',
  tagline: 'Tsushima, 1274. A samurai fights to reclaim his home.',
  theme: {
    '--canvas': '#191d18',
    '--surface': '#242920',
    '--paper': '#f7ead1',
    '--muted': '#c5bfae',
    '--accent': '#e49679',
    '--ink': '#231915',
  },
  scene: {
    atmosphere: 'guiding-wind',
    effect: 'guiding-wind',
    layers: [
      { role: 'environment', src: `${media}/environment.webp`, depth: 8 },
      { role: 'subject', src: `${media}/subject.webp`, depth: 37 },
    ],
  },
  journal: {
    backdrop: `${media}/journal.webp`,
    artwork: 'https://www.ianchiew.com/ghost-of-tsushima/',
    credit: 'Pampas Field and Castle Shimura concept art by Ian Jun Wei Chiew',
    theme: {
      '--canvas': '#191d18',
      '--surface': '#242920',
      '--paper': '#f7ead1',
      '--muted': '#c5bfae',
      '--accent': '#e49679',
      '--line': '#e0d3b844',
    },
  },
  overview: {
    title: 'Where the wind leads',
    description: 'Jin Sakai survives the first battle of the Mongol invasion and sets out to take back Tsushima. As he crosses the island, the wind bends the grass toward his next destination, and empty roads lead to shrines, settlements, and occupied forts.',
  },
  gallery: [
    {
      title: 'Guiding Wind',
      description: 'Call up a gust to find a marked destination and watch which way the grass bends.',
      src: `${media}/world-01.webp`,
      alt: 'Jin looks across a grassy hillside toward distant mountains',
    },
    {
      title: 'Shrines of Tsushima',
      description: 'Follow torii gates to secluded shrines, where Jin can earn charms by paying his respects.',
      src: `${media}/world-02.webp`,
      alt: 'Stone steps and statues beneath a canopy of golden ginkgo leaves',
    },
    {
      title: 'Duels',
      description: 'In a duel, Jin has to read one opponent’s guard and judge when to parry, dodge, or strike.',
      src: `${media}/world-03.webp`,
      alt: 'Two swordsmen face each other beneath a red maple',
    },
    {
      title: 'The coast',
      description: 'Fishing huts and paths above the water give Jin reasons to leave the main road.',
      src: `${media}/world-04.webp`,
      alt: 'Jin looks out from a green hillside over sea cliffs',
    },
    {
      title: 'Kurosawa Mode',
      description: 'Black and white with visible film grain, inspired by Akira Kurosawa’s samurai films.',
      src: `${media}/world-05.webp`,
      alt: 'Monochrome view of Jin holding a drawn sword in a windswept field',
    },
  ],
  castTitle: 'Allies and adversaries',
  cast: [
    {
      id: 'jin-sakai', name: 'Jin Sakai', role: 'Samurai of Clan Sakai',
      description: 'After the defeat at Komoda Beach, Jin adopts the Ghost’s tactics to defend Tsushima. Each step takes him further from the samurai code his uncle taught him.',
      portrait: `${media}/jin-sakai.webp`,
      source: 'https://gmedia.playstation.com/is/image/SIEPDC/ghost-of-tsushima-jin-column-image-02-ps4-en-27apr20',
    },
    {
      id: 'khotun-khan', name: 'Khotun Khan', role: 'Commander of the invading army',
      description: 'The Mongol commander studies the samurai’s customs and tactics before landing on Tsushima. He uses that knowledge to demand surrender and exploit the island’s divisions.',
      portrait: `${media}/khotun-khan.webp`,
      source: 'https://gmedia.playstation.com/is/image/SIEPDC/ghost-of-tsushima-khan-column-image-01-ps4-en-27apr20',
    },
    {
      id: 'yuna', name: 'Yuna', role: 'Thief and Jin’s ally',
      description: 'Yuna rescues Jin after the battle at Komoda Beach. She teaches him how to move unseen and asks for his help saving her brother, Taka.',
      portrait: `${media}/yuna.webp`,
      source: 'https://www.amisthiosintraining.com/virtualfotodivisionblog/yuna-08202021-ghost-of-tsushima-directors-cut',
      sourceLabel: 'Virtual Foto Division',
    },
    {
      id: 'lord-shimura', name: 'Lord Shimura', role: 'Lord of Tsushima',
      description: 'Jin’s uncle raised him and trained him as a samurai. The invasion tests their bond as Jin begins to question the rules Shimura taught him to live by.',
      portrait: `${media}/lord-shimura.webp`,
      source: 'https://gmedia.playstation.com/is/image/SIEPDC/ghost-of-tsushima-jin-column-image-01-ps4-en-27apr20',
    },
  ],
  trailer: 'https://www.youtube.com/watch?v=rTNfgIAi3pY',
  official,
  artwork: 'https://www.deviantart.com/bandicootbrawl96/art/Jin-Sakai-PNG-Ghost-of-Tsushima-859098223',
};
