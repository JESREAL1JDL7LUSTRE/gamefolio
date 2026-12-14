const id = 'sekiro-shadows-die-twice';
const media = `/${id}`;
const steam = 'https://store.steampowered.com/app/814380/Sekiro_Shadows_Die_Twice__GOTY_Edition/';
const steamAssets = 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/814380';
const wiki = 'https://sekiro.fandom.com/wiki';
const wikiLabel = 'FromSoftware screenshot · Sekiro Wiki';

export const sekiroShadowsDieTwice = {
  id,
  title: 'Sekiro: Shadows Die Twice',
  titleArtwork: {
    src: `${media}/title.webp`,
    width: 640,
    height: 168,
    source: `${steamAssets}/logo.png`,
  },
  studio: 'FromSoftware',
  genre: 'Action-Adventure',
  release: 'March 22, 2019',
  platforms: 'PC · PlayStation · Xbox',
  tagline: 'Sengoku-era Ashina is burning. A one-armed shinobi sets out to take back his lord, and he can’t afford to lose twice.',
  theme: {
    '--canvas': '#0e0a09',
    '--surface': '#1c1411',
    '--paper': '#f0e5d2',
    '--muted': '#bfae98',
    '--accent': '#e0663a',
    '--ink': '#0e0a09',
  },
  scene: {
    atmosphere: 'ashina-maple',
    effect: 'perilous-strike',
    layers: [
      // Steam store key art for Sekiro, with Wolf lifted out and the fire painted over where he stood.
      { role: 'environment', src: `${media}/environment.webp`, depth: 8 },
      { role: 'subject', src: `${media}/subject.webp`, depth: 34 },
    ],
  },
  journal: {
    backdrop: `${media}/journal.webp`,
    artwork: steam,
    credit: 'Sunken Valley · FromSoftware in-game capture',
    theme: {
      '--canvas': '#120d0b',
      '--surface': '#211815',
      '--paper': '#efe3cf',
      '--muted': '#bba995',
      '--accent': '#e46a3e',
      '--line': '#d8b99a40',
    },
  },
  overview: {
    title: 'Ashina in its last autumn',
    description: 'Sekiro: Shadows Die Twice is an action-adventure game about a shinobi named Wolf in a fictional Sengoku-era Japan. In duels, well-timed deflections can break an opponent’s posture and open them up for a deathblow.',
  },
  gallery: [
    {
      title: 'Rooftops and maples',
      description: 'Ashina’s tiled roofs sit among the autumn trees. A shinobi can follow the ridgelines instead of the road.',
      src: `${media}/world-rooftops.webp`,
      alt: 'A lone shinobi walks along the ridge of a tiled roof under red autumn maples.',
    },
    {
      title: 'The grappling hook',
      description: 'The prosthetic arm pulls Wolf toward any branch or eave he can reach. It turns every battlement into a way across.',
      src: `${media}/world-grapple.webp`,
      alt: 'Wolf swings through the air on his grappling hook above a snowy castle town.',
    },
    {
      title: 'Senpou Temple',
      description: 'Monks keep their hall high on Mt. Kongo, where the maples have turned and the fog carries the sound of old bells.',
      src: `${media}/world-senpou.webp`,
      alt: 'A shinobi stands in front of a mountain temple surrounded by red maples.',
    },
    {
      title: 'Posture duels in the snow',
      description: 'Sekiro asks him to break his enemy’s posture, not simply drain a health bar. The duel ends when one swordsman can’t hold his stance.',
      src: `${media}/world-snow.webp`,
      alt: 'Wolf faces an armored samurai with a long spear in the snow.',
    },
    {
      title: 'Moon over Ashina',
      description: 'The town goes quiet at night. Patrols gather at the gates, and a shinobi gets one chance to pick a path past them.',
      src: `${media}/world-moon.webp`,
      alt: 'A full moon shines through the gate of a stone fortress in Ashina.',
    },
    {
      title: 'Hirata’s fire',
      description: 'The old fires never go out in Hirata Estate. Lady Butterfly dances against a statue of Buddha that glows in the flames.',
      src: `${media}/world-hirata.webp`,
      alt: 'Lady Butterfly stands in a burning hall before a giant golden statue.',
    },
    {
      title: 'The Fountainhead Palace',
      description: 'Mist wraps the cliffs, and a figure drifts over the peaks. Here the Divine Heir’s bloodline reaches its source.',
      src: `${media}/world-fountainhead.webp`,
      alt: 'A pale figure floats above misty green cliffs in the Fountainhead Palace.',
    },
  ],
  castTitle: 'Shadows of Ashina',
  cast: [
    {
      id: 'wolf',
      name: 'Wolf',
      role: 'The one-armed shinobi',
      description: 'Wolf lost his arm and his lord in the same night. He now carries a prosthetic with a hidden blade, and his mission is to bring the Divine Heir back from Ashina Castle.',
      portrait: `${media}/wolf.webp`,
      source: steam,
      sourceLabel: 'FromSoftware screenshot · Steam',
    },
    {
      id: 'genichiro',
      name: 'Genichiro Ashina',
      role: 'The Ashina clan’s lord',
      description: 'Genichiro grew up to defend his grandfather’s castle with any means he can find. He stands between Wolf and Kuro, with a bow, a blade and storms called down from the clouds.',
      portrait: `${media}/genichiro.webp`,
      source: `${wiki}/Genichiro_Ashina`,
      sourceLabel: wikiLabel,
    },
    {
      id: 'emma',
      name: 'Emma',
      role: 'The Ashina physician',
      description: 'Emma serves the Ashina as a healer. Beneath the gentle manner is a steady hand, and she guards the secret of the sword saint who made the clan.',
      portrait: `${media}/emma.webp`,
      source: `${wiki}/Emma`,
      sourceLabel: wikiLabel,
    },
    {
      id: 'kuro',
      name: 'Kuro',
      role: 'The Divine Heir',
      description: 'Kuro’s blood grants those who share it something close to immortality. Others want it for themselves, so he trusts Wolf with his life, and Wolf has sworn to protect him.',
      portrait: `${media}/kuro.webp`,
      source: `${wiki}/Divine_Child_of_Rejuvenation`,
      sourceLabel: wikiLabel,
    },
  ],
  trailer: 'https://www.youtube.com/watch?v=rXMX4YJ7Lks',
  official: 'https://www.sekirothegame.com/',
  artwork: steam,
};

export const sekiroShadowsDieTwiceRoster = {
  protagonist: 'Wolf',
  categories: ['Action-Adventure'],
  accent: '#e8703f',
  secondary: '#d1a54a',
  // Wolf’s Loaded Axe leap, cut from FromSoftware’s Steam store screenshot ss_15f0e9982621aed44900215ad283811af0779b1d.
  actionSrc: `${media}/action.webp`,
  idleScale: 1.55,
  idleX: 0,
  idleY: -2,
  actionScale: 1.5,
  actionX: 0,
  actionY: -2,
};
