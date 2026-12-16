const id = 'assassins-creed-revelations';
const media = `/${id}`;
const official = 'https://www.ubisoft.com/en-us/game/assassins-creed/assassins-creed-revelations';
const steamStore = 'https://store.steampowered.com/app/201870/Assassins_Creed_Revelations/';
const wikiBase = 'https://assassinscreed.fandom.com/wiki';

export const assassinsCreedRevelations = {
  id,
  title: "Assassin's Creed: Revelations",
  titleLines: ["Assassin's Creed", 'Revelations'],
  titleArtwork: {
    src: `${media}/title.webp`,
    width: 1056,
    height: 408,
    source: 'https://logos.fandom.com/wiki/Assassin%27s_Creed:_Revelations',
  },
  studio: 'Ubisoft Montreal',
  genre: 'Stealth Action-Adventure',
  release: 'November 15, 2011',
  platforms: 'PC · PS3 · PS4 · Xbox 360 · Xbox One · Switch',
  tagline: 'Follow Altaïr’s Masyaf Seals through sunlit Constantinople to close Ezio Auditore’s final chapter.',
  theme: {
    '--canvas': '#100f12',
    '--surface': '#19171c',
    '--paper': '#f4ece0',
    '--muted': '#c0b6ab',
    '--accent': '#d9a44b',
    '--ink': '#100f12',
  },
  scene: {
    atmosphere: 'bosphorus-embers',
    effect: 'hookblade-sweep',
    layers: [
      { role: 'environment', src: `${media}/environment.webp`, depth: 8, source: `${wikiBase}/Hagia_Sophia` },
      { role: 'subject', src: `${media}/subject-ezio.webp`, depth: 38, source: `${wikiBase}/Ezio_Auditore_da_Firenze` },
    ],
  },
  journal: {
    backdrop: `${media}/environment.webp`,
    artwork: steamStore,
    credit: 'Constantinople 1511 concept art & cutscenes · Ubisoft Montreal',
    theme: {
      '--canvas': '#131115',
      '--surface': '#1c191f',
      '--paper': '#f4ece0',
      '--muted': '#c0b6ab',
      '--accent': '#d9a44b',
      '--line': '#d9a44b38',
    },
  },
  overview: {
    title: 'Memory Seals of the Bosphorus',
    description: 'Now fifty-two, Master Assassin Ezio Auditore journeys to Ottoman Constantinople in search of five Masyaf keys hidden beneath the Sultan’s city—uncovering Altaïr’s final memories while Mentor Yusuf Tazim arms him with the Hookblade.',
  },
  gallery: [
    {
      title: 'The Golden Horn',
      description: 'Trading carracks and galleys crowd Constantinople’s harbor beneath minaret-crowned hills across the Bosphorus.',
      src: `${media}/world-01.webp`,
      alt: 'Busy Ottoman harbor looking up toward Constantinople skyline domes.',
      source: `${wikiBase}/Constantinople`,
    },
    {
      title: 'The Grand Bazaar',
      description: 'Sunbeams slice through vaulted brick arches crowded with merchants, Janissaries, and secret Assassin alcoves.',
      src: `${media}/world-02.webp`,
      alt: 'Sunlight streaming into the bustling vaulted walkways of the Grand Bazaar.',
      source: `${wikiBase}/Grand_Bazaar`,
    },
    {
      title: 'Beneath Hagia Sophia',
      description: 'Beneath golden mosaics and soaring stone pendentives waits the Ishak Pasha secret of Constantinople.',
      src: `${media}/world-03.webp`,
      alt: 'Sunlight pouring across the grand interior dome and galleries of Hagia Sophia.',
      source: `${wikiBase}/Hagia_Sophia`,
    },
    {
      title: 'Topkapi Palace Courts',
      description: 'Cypress gardens and gilded pavilions overlook the Sea of Marmara at the heart of imperial Ottoman intrigue.',
      src: `${media}/world-04.webp`,
      alt: 'Aerial view over the walled courtyards and domes of Topkapi Palace.',
      source: `${wikiBase}/Topkap%C4%B1_Palace`,
    },
    {
      title: 'Underground Derinkuyu',
      description: 'Carved deep inside Anatolian rock in Cappadocia, Byzantine Templars shelter an entire subterranean fortress city.',
      src: `${media}/world-05.webp`,
      alt: 'Torchlit rocky chambers inside the underground city of Cappadocia.',
      source: `${wikiBase}/Cappadocia`,
    },
    {
      title: 'Zipline Across the Gables',
      description: 'Equipped with Yusuf Tazim’s Hookblade, Ezio hooks overhead cables to cross crowded Galata districts at speed.',
      src: `${media}/world-06.webp`,
      alt: 'Ezio ziplining rapidly with the Hookblade high above terracotta roofs.',
      source: `${wikiBase}/Hookblade`,
    },
  ],
  castTitle: 'Crossroads of Constantinople',
  cast: [
    {
      id: 'ezio-constantinople',
      name: 'Ezio Auditore',
      role: 'Aging Mentor · Roger Craig Smith',
      description: 'Grey-bearded yet relentless, Ezio follows Altaïr’s footsteps from ruined Masyaf to Constantinople—seeking answers before laying down his blades.',
      portrait: `${media}/cast-ezio.webp`,
      source: `${wikiBase}/Ezio_Auditore_da_Firenze`,
      sourceLabel: 'In-game cutscene · Memory letter to Claudia',
    },
    {
      id: 'sehzade-ahmet',
      name: 'Şehzade Ahmet',
      role: 'Byzantine Templar Grand Master · Tamer Hassan',
      description: 'Soft-spoken imperial heir in public and calculating Templar schemer in secret, coveting Altaïr’s Masyaf Library for himself.',
      portrait: `${media}/cast-ahmet.webp`,
      source: `${wikiBase}/Ahmet`,
      sourceLabel: 'In-game cutscene · Palace confrontation',
    },
    {
      id: 'yusuf-tazim',
      name: 'Yusuf Tazim',
      role: 'Mentor of the Ottoman Brotherhood · Chris Parson',
      description: 'Warm-hearted commander of Constantinople’s Assassins who greets Ezio as an equal and teaches him the Hookblade.',
      portrait: `${media}/cast-yusuf-tazim.webp`,
      source: `${wikiBase}/Yusuf_Tazim`,
      sourceLabel: 'In-game cutscene · Galata arrival',
    },
    {
      id: 'sofia-sartor',
      name: 'Sofia Sartor',
      role: 'Venetian Book Collector · Anna Tuairivera',
      description: 'Sharp-witted scholar in Galata whose maps of Polo’s travels lead Ezio to the Memory Seals—and a life beyond war.',
      portrait: `${media}/cast-sofia-sartor.webp`,
      source: `${wikiBase}/Sofia_Sartor`,
      sourceLabel: 'In-game cutscene · Sofia’s bookshop',
    },
  ],
  trailer: 'https://www.youtube.com/watch?v=q696C7vWJg0',
  official,
  artwork: steamStore,
};

export const assassinsCreedRevelationsRoster = {
  protagonist: 'Ezio Auditore',
  categories: ['Stealth', 'Action-Adventure', 'Open-World'],
  accent: '#d9a44b',
  secondary: '#b83a2d',
  // Official Ubisoft Revelations key art of Master Assassin Ezio with twin blades extended.
  actionSrc: `${media}/action.webp`,
  idleScale: 0.88,
  idleX: -6,
  idleY: -5,
  actionScale: 1.38,
  actionX: 0,
  actionY: -6,
};
