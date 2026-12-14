const id = 'black-myth-wukong';
const media = `/${id}`;
const steam = 'https://store.steampowered.com/app/2358720/Black_Myth_Wukong/';
const steamAssets = 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2358720';
const finalTrailer = 'https://www.youtube.com/watch?v=bzyMLoSwYvk';
const releaseTrailer = 'https://www.youtube.com/watch?v=7eS7schhJ8k';

export const blackMythWukong = {
  id,
  title: 'Black Myth: Wukong',
  originalTitle: '黑神话：悟空',
  originalTitleLang: 'zh-Hans',
  titleArtwork: {
    src: `${media}/title.webp`,
    width: 1219,
    height: 321,
    source: `${steamAssets}/logo_2x.png`,
  },
  studio: 'Game Science',
  genre: 'Action RPG',
  release: 'August 20, 2024',
  platforms: 'PC · PS5 · Xbox Series X|S',
  tagline: 'Follow the Monkey King’s trail through a world of gods and yaoguai.',
  theme: {
    '--canvas': '#16130f',
    '--surface': '#30251b',
    '--paper': '#f4e8d5',
    '--muted': '#d3be9f',
    '--accent': '#ffc275',
    '--ink': '#17110d',
    '--line': '#e9b57a3d',
  },
  scene: {
    atmosphere: 'wukong-embers',
    effect: 'ring-of-fire',
    // The scenery and cutout use Game Science's Steam library and storefront artwork.
    layers: [
      { role: 'environment', src: `${media}/environment.webp`, depth: 9 },
      { role: 'subject', src: `${media}/subject.webp`, depth: 38 },
    ],
  },
  journal: {
    backdrop: `${media}/journal.webp`,
    artwork: `${releaseTrailer}&t=14s`,
    credit: 'Mural still from Game Science’s release date trailer',
    theme: {
      '--canvas': '#211a14',
      '--surface': '#302419',
      '--paper': '#f3e5cd',
      '--muted': '#d1b99a',
      '--accent': '#ffbf74',
      '--line': '#e9b57a47',
    },
  },
  overview: {
    title: 'The road west',
    description: 'Black Myth: Wukong is an action RPG inspired by the Chinese novel Journey to the West. The Destined One follows the Monkey King’s trail and changes staff stances to match the openings enemies leave.',
  },
  gallery: [
    // Game Science’s final trailer, 0:50.
    {
      title: 'Temple roofs at dusk',
      description: 'Curved eaves rise through the trees. Shrines mark places to rest and prepare for the next stretch of road.',
      src: `${media}/world-shrine-sunset.webp`,
      alt: 'Temple roofs and pine branches silhouetted against the setting sun.',
    },
    // Game Science’s Steam screenshots 1–3.
    {
      title: 'Forest encounters',
      description: 'A narrow forest path opens into a clearing with just enough room to read a yaoguai’s attack.',
      src: `${media}/world-forest.webp`,
      alt: 'The Destined One faces a figure with a burning weapon in a mossy forest.',
    },
    {
      title: 'Staff combat',
      description: 'Smash, Pillar and Thrust each give the staff a different use, from closing distance to striking out of an enemy’s reach.',
      src: `${media}/world-pool.webp`,
      alt: 'A bright arc follows a staff swing beside a wooden structure.',
    },
    {
      title: 'A courtyard in autumn',
      description: 'Gold leaves frame a fight at the temple steps, where the open courtyard gives the staff room to swing.',
      src: `${media}/world-maple.webp`,
      alt: 'Combat beneath autumn trees in a temple courtyard.',
    },
    // Game Science’s launch and final trailers, 0:32, 0:15, 1:45 and 4:28.
    {
      title: 'Stone guardians',
      description: 'Colossal figures sit above the path, their faces and robes slowly weathering into the mountainside.',
      src: `${media}/world-statue.webp`,
      alt: 'The Destined One stands below a massive seated statue.',
    },
    {
      title: 'Cliffside carvings',
      description: 'Figures and shrines cut into the rock lead the eye through a narrow ravine.',
      src: `${media}/world-cliffs.webp`,
      alt: 'Stone figures carved into the walls of a sunlit ravine.',
    },
    {
      title: 'Winter in the New West',
      description: 'A temple roof is just visible across the ice, beyond a tree bent low under the snow.',
      src: `${media}/world-snow-lake.webp`,
      alt: 'A snowbound temple across an icy lake beneath a leaning tree.',
    },
    {
      title: 'Ring of Fire',
      description: 'The staff traces a circle of flame on the ground. Staying inside gives the Destined One a place to recover.',
      src: `${media}/world-firering.webp`,
      alt: 'A ring of orange flame glows around figures in a snowy courtyard.',
    },
  ],
  castTitle: 'Along the pilgrimage',
  cast: [
    {
      id: 'sun-wukong',
      name: 'Sun Wukong',
      role: 'The Monkey King',
      description: 'Sun Wukong faces Erlang and the celestial army in the prologue. The search for his six relics sends the Destined One west.',
      portrait: `${media}/sun-wukong.webp`,
      source: 'https://ascii.jp/elem/000/004/218/4218821/3/',
      sourceLabel: 'Prologue still via ASCII.jp',
    },
    {
      id: 'destined-one',
      name: 'The Destined One',
      role: 'Heir to the Monkey King',
      description: 'A young monkey sets out to recover the six relics of Sun Wukong. He fights with a staff and learns spells and transformations along the way.',
      portrait: `${media}/destined-one.webp`,
      source: 'https://blast.tv/gaming/news/black-myth-wukong-best-mid-game-builds',
      sourceLabel: 'In-game still via BLAST',
    },
    {
      id: 'erlang',
      name: 'Erlang, the Sacred Divinity',
      role: 'The celestial rival',
      description: 'The three-eyed warrior confronts Sun Wukong in the prologue. His challenge is the first hint that the old pilgrimage still has unfinished business.',
      portrait: `${media}/erlang.webp`,
      source: 'https://screenplaysmag.com/blog/black-myth-wukong-erlang-shen-the-sacred-divinity-boss-fight/',
      sourceLabel: 'Prologue still via Screen Plays Mag',
    },
    {
      id: 'zhu-bajie',
      name: 'Zhu Bajie',
      role: 'A veteran of the first pilgrimage',
      description: 'The sharp-tongued boar fought alongside Sun Wukong on the original journey. He brings his rake, his temper and his memories of the Monkey King to this one.',
      portrait: `${media}/zhu-bajie.webp`,
      source: 'https://odysee.com/@JasonsVideoGamesSource:9/black-myth-wukong-chapter-3-leave-turtle:2',
      sourceLabel: 'Bitter Lake cutscene',
    },
  ],
  trailer: finalTrailer,
  official: 'https://gamesci.cn/wukong/',
  artwork: `${steamAssets}/library_hero_2x.jpg`,
};

export const blackMythWukongRoster = {
  protagonist: 'The Destined One',
  categories: ['Action RPG', 'Action-Adventure'],
  accent: '#ffbf74',
  secondary: '#c34b29',
  // Supplied by the owner, rotated upright and cut out for the roster.
  actionSrc: `${media}/action.webp`,
  idleScale: 1.13,
  idleX: -4,
  idleY: 7,
  actionScale: 2.02,
  actionX: 0,
  actionY: -12,
};
