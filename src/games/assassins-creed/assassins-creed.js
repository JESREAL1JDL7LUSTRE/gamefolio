const id = 'assassins-creed';
const media = `/${id}`;
const official = 'https://www.ubisoft.com/en-us/game/assassins-creed/assassins-creed';
const steamStore = 'https://store.steampowered.com/app/15100/Assassins_Creed_Directors_Cut_Edition/';
const wikiBase = 'https://assassinscreed.fandom.com/wiki';

export const assassinsCreed = {
  id,
  title: "Assassin's Creed",
  titleLines: ["Assassin's", 'Creed'],
  titleArtwork: {
    src: `${media}/title.webp`,
    width: 1902,
    height: 900,
    source: 'https://commons.wikimedia.org/wiki/File:Assassin%27s_Creed_Logo.png',
  },
  studio: 'Ubisoft Montreal',
  genre: 'Stealth Action-Adventure',
  release: 'November 13, 2007',
  platforms: 'PC · PS3 · Xbox 360',
  tagline: 'Nothing is true; everything is permitted. Walk the Third Crusade as Master Assassin Altaïr Ibn-La’Ahad.',
  theme: {
    '--canvas': '#0e1214',
    '--surface': '#171d20',
    '--paper': '#f2ede2',
    '--muted': '#b5b8b0',
    '--accent': '#7fd4e8',
    '--ink': '#0e1214',
  },
  scene: {
    atmosphere: 'levant-feathers',
    effect: 'animus-desync',
    layers: [
      { role: 'environment', src: `${media}/environment.webp`, depth: 8, source: `${wikiBase}/Jerusalem` },
      { role: 'subject', src: `${media}/subject.webp`, depth: 38, source: `${wikiBase}/Alta%C3%AFr_Ibn-La%27Ahad` },
    ],
  },
  journal: {
    backdrop: `${media}/environment.webp`,
    artwork: steamStore,
    credit: 'Third Crusade Levant vistas · Ubisoft Montreal',
    theme: {
      '--canvas': '#ece5d7',
      '--surface': '#e1d7c4',
      '--paper': '#1f2426',
      '--muted': '#575a54',
      '--accent': '#8c2d23',
      '--line': '#2a2b2840',
    },
  },
  overview: {
    title: 'Memory Corridor of 1191',
    description: "Relived through Desmond Miles inside Abstergo’s Animus, Assassin’s Creed sends disgraced Master Assassin Altaïr across Damascus, Acre, and Jerusalem to eliminate nine Templar conspirators and uncover the secret behind the Apple of Eden.",
  },
  gallery: [
    {
      title: 'Damascus Under Sun',
      description: 'Whitewashed domes and sandstone minarets stretch across the desert horizon from Masyaf’s southern approaches.',
      src: `${media}/world-01.webp`,
      alt: 'Altaïr perched atop a Damascus minaret overlooking the sunlit sandstone city.',
      source: `${wikiBase}/Damascus`,
    },
    {
      title: 'The Leap of Faith',
      description: 'From towering spires above crowded souks, Assassins plunge straight down into bales of straw below.',
      src: `${media}/world-02.webp`,
      alt: 'Altaïr diving headfirst in a Leap of Faith high above the rooftops of Damascus.',
      source: `${wikiBase}/Leap_of_Faith`,
    },
    {
      title: 'Social Stealth',
      description: 'Cloaked in white robes, Altaïr vanishes among travelling scholars to slip past Crusader patrols unseen.',
      src: `${media}/world-03.webp`,
      alt: 'Altaïr walking in formation with robed scholars along a misty road.',
      source: `${wikiBase}/Social_stealth`,
    },
    {
      title: 'The Plain of Arsuf',
      description: 'Before King Richard the Lionheart and Templar knights, Altaïr exposes the true conspiracy behind the Crusade.',
      src: `${media}/world-04.webp`,
      alt: 'Altaïr standing before King Richard and armored Templar knights in camp.',
      source: `${wikiBase}/Richard_I_of_England`,
    },
    {
      title: 'Masyaf Fortress Library',
      description: 'Within the mountain citadel of the Levantine Brotherhood, Al Mualim assigns each blade its target.',
      src: `${media}/world-05.webp`,
      alt: 'Altaïr meeting Al Mualim inside the arched stone study at Masyaf.',
      source: `${wikiBase}/Masyaf`,
    },
    {
      title: 'Jerusalem Courtyard',
      description: 'Crowded funeral courtyards hide Templar decoys and ambush routes beneath ancient stone arcades.',
      src: `${media}/world-06.webp`,
      alt: 'Altaïr approaching a Templar gathering inside a shadowed Jerusalem courtyard.',
      source: `${wikiBase}/Jerusalem`,
    },
  ],
  castTitle: 'Voices of the Levant',
  cast: [
    {
      id: 'altair',
      name: "Altaïr Ibn-La'Ahad",
      role: 'Levantine Master Assassin · Philip Shahbaz',
      description: 'Stripped of rank after breaking the Creed at Solomon’s Temple, Altaïr earns back his honor target by target across the Holy Land.',
      portrait: `${media}/cast-altair.webp`,
      source: `${wikiBase}/Alta%C3%AFr_Ibn-La%27Ahad`,
      sourceLabel: 'In-game cinematic still · Acre',
    },
    {
      id: 'al-mualim',
      name: 'Al Mualim',
      role: 'Mentor of Masyaf · Peter Renaday',
      description: 'The silver-tongued Mentor who raised Altaïr in the Brotherhood—and concealed his own pact for the Apple of Eden until their final duel.',
      portrait: `${media}/cast-al-mualim.webp`,
      source: `${wikiBase}/Al_Mualim`,
      sourceLabel: 'Memory Corridor cutscene',
    },
    {
      id: 'robert-de-sable',
      name: 'Robert de Sablé',
      role: 'Grand Master of the Knights Templar · Jean-Philippe Dandenaud',
      description: 'Ruthless leader of the Templar Rite in 1191, whose dying confession at Arsuf shatters everything Altaïr believed about his targets.',
      portrait: `${media}/cast-robert-de-sable.webp`,
      source: `${wikiBase}/Robert_de_Sabl%C3%A9`,
      sourceLabel: 'Memory Corridor cutscene',
    },
    {
      id: 'malik-al-sayf',
      name: 'Malik Al-Sayf',
      role: 'Jerusalem Bureau Rafiq · Haaz Sleiman',
      description: 'Scarred at Solomon’s Temple by Altaïr’s arrogance, Malik rises from bitter rival to Altaïr’s most trusted brother-in-arms.',
      portrait: `${media}/cast-malik-al-sayf.webp`,
      source: `${wikiBase}/Malik_Al-Sayf`,
      sourceLabel: 'Jerusalem Bureau cutscene',
    },
  ],
  trailer: 'https://www.youtube.com/watch?v=RjQ6ZtyXoA0',
  official,
  artwork: steamStore,
};

export const assassinsCreedRoster = {
  protagonist: "Altaïr Ibn-La'Ahad",
  categories: ['Stealth', 'Action-Adventure'],
  accent: '#7fd4e8',
  secondary: '#8c2d23',
  // Official Ubisoft Assassin's Creed promotional render of Altaïr in combat stride.
  actionSrc: `${media}/action.webp`,
  idleScale: 0.84,
  idleX: 0,
  idleY: -6,
  actionScale: 1.06,
  actionX: 2,
  actionY: -6,
};
