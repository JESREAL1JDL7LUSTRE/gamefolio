const id = 'assassins-creed-brotherhood';
const media = `/${id}`;
const official = 'https://www.ubisoft.com/en-us/game/assassins-creed/assassins-creed-brotherhood';
const steamStore = 'https://store.steampowered.com/app/48190/Assassins_Creed_Brotherhood/';
const wikiBase = 'https://assassinscreed.fandom.com/wiki';

export const assassinsCreedBrotherhood = {
  id,
  title: "Assassin's Creed: Brotherhood",
  titleLines: ["Assassin's Creed", 'Brotherhood'],
  titleArtwork: {
    src: `${media}/title.webp`,
    width: 1280,
    height: 482,
    source: 'https://commons.wikimedia.org/wiki/File:Assassin%27s_Creed_Brotherhood_logo.svg',
  },
  studio: 'Ubisoft Montreal',
  genre: 'Stealth Action-Adventure',
  release: 'November 16, 2010',
  platforms: 'PC · PS3 · PS4 · Xbox 360 · Xbox One · Switch',
  tagline: 'Rebuild the Roman Brotherhood from ash and topple the Borgia empire one signal at a time.',
  theme: {
    '--canvas': '#120d0e',
    '--surface': '#1c1415',
    '--paper': '#f4ece3',
    '--muted': '#bfb4ac',
    '--accent': '#d84b3a',
    '--ink': '#120d0e',
  },
  scene: {
    atmosphere: 'rome-ash',
    effect: 'brotherhood-signal',
    layers: [
      { role: 'environment', src: `${media}/environment.webp`, depth: 8, source: `${wikiBase}/Rome` },
      { role: 'subject', src: `${media}/subject.webp`, depth: 39, source: `${wikiBase}/Ezio_Auditore_da_Firenze` },
    ],
  },
  journal: {
    backdrop: `${media}/environment.webp`,
    artwork: steamStore,
    credit: 'E3 2010 Roman CGI · Digic Pictures / Ubisoft Montreal',
    theme: {
      '--canvas': '#141010',
      '--surface': '#1e1717',
      '--paper': '#f4ece3',
      '--muted': '#c0b5ad',
      '--accent': '#d84b3a',
      '--line': '#ddb2623a',
    },
  },
  overview: {
    title: 'Rome Under the Borgia',
    description: 'After Cesare Borgia’s cannon siege shatters Monteriggioni, Ezio rides to Rome to recruit ordinary citizens into a disciplined Brotherhood—calling down coordinated Assassin ambushes and Arrow Storms across Europe’s grandest capital.',
  },
  gallery: [
    {
      title: 'The Colosseum Ruins',
      description: 'Sunlight pours across ancient travertine arches where Borgia banners claim the Eternal City.',
      src: `${media}/world-01.webp`,
      alt: 'Roman ruins and the Colosseum bathed in warm morning sun.',
      source: steamStore,
    },
    {
      title: 'Eyes Over Rome',
      description: 'From high bell towers, Master Assassin Ezio surveys every district under Papal guard patrol.',
      src: `${media}/world-02.webp`,
      alt: 'Ezio and a Brotherhood Assassin looking out over the Roman skyline.',
      source: steamStore,
    },
    {
      title: 'The Brotherhood Signal',
      description: 'One raised hand calls hidden recruits onto the piazza—turning an outnumbered duel into an ambush.',
      src: `${media}/world-03.webp`,
      alt: 'Ezio standing opposite a Templar commander beneath an arched Roman sunset.',
      source: steamStore,
    },
    {
      title: 'Walking Among the Crowd',
      description: 'In the shadow of St. Peter’s, Ezio tracks Borgia captains through bustling sunlit markets.',
      src: `${media}/world-04.webp`,
      alt: 'Ezio striding calmly through a Roman market square.',
      source: steamStore,
    },
    {
      title: 'Papal Guards & Templar Steel',
      description: 'Heavily armored Papal forces encircle the courtyard—until Ezio’s recruits close the trap.',
      src: `${media}/world-05.webp`,
      alt: 'Armored Papal guards surrounding an Assassin recruit in a sunlit square.',
      source: steamStore,
    },
    {
      title: 'Clash on the Piazza Steps',
      description: 'Crossbow bolts, hidden blades, and horseback chases erupt across Rome’s cobbled avenues.',
      src: `${media}/world-06.webp`,
      alt: 'Ezio lunging forward amid a dust-choked skirmish against Papal guards.',
      source: steamStore,
    },
  ],
  castTitle: 'Commanders of the Eternal City',
  cast: [
    {
      id: 'ezio-mentor',
      name: 'Ezio Auditore',
      role: 'Il Mentore · Roger Craig Smith',
      description: 'Older, wiser, and forged by Monteriggioni’s fall, Ezio transforms from lone avenger into the Mentor who rebuilds the Italian Creed.',
      portrait: `${media}/cast-ezio.webp`,
      source: steamStore,
      sourceLabel: 'E3 2010 CGI sunset frame',
    },
    {
      id: 'cesare-borgia',
      name: 'Cesare Borgia',
      role: 'Captain General of the Papal Armies · Andreas Apergis',
      description: 'Ambitious, ruthless, and convinced no man can murder him, Cesare wages war across Italy to crown himself king.',
      portrait: `${media}/cast-cesare-borgia.webp`,
      source: steamStore,
      sourceLabel: 'E3 2010 CGI frame',
    },
    {
      id: 'niccolo-machiavelli',
      name: 'Niccolò Machiavelli',
      role: 'Roman Brotherhood Mentor · Shawn Baichoo',
      description: 'Philosopher, tactician, and former leader of the Roman Assassins who tests Ezio’s resolve amid political betrayal.',
      portrait: `${media}/cast-machiavelli.webp`,
      source: `${wikiBase}/Niccol%C3%B2_Machiavelli`,
      sourceLabel: 'Tiber Island cutscene',
    },
    {
      id: 'claudia-auditore',
      name: 'Claudia Auditore',
      role: 'Madam of the Rosa in Fiore · Angela Galuppo',
      description: 'Once Monteriggioni’s bookkeeper, Claudia steps onto the battlefield herself and earns induction into the Roman Brotherhood.',
      portrait: `${media}/cast-claudia-auditore.webp`,
      source: `${wikiBase}/Claudia_Auditore`,
      sourceLabel: 'Tiber Island induction cutscene',
    },
  ],
  trailer: 'https://www.youtube.com/watch?v=RVNfLKS_iiw',
  official,
  artwork: steamStore,
};

export const assassinsCreedBrotherhoodRoster = {
  protagonist: 'Ezio Auditore',
  categories: ['Stealth', 'Action-Adventure', 'Open-World'],
  accent: '#d84b3a',
  secondary: '#ddb262',
  // Official Ubisoft Brotherhood key art of Mentor Ezio crossing twin hidden blades.
  actionSrc: `${media}/action.webp`,
  idleScale: 0.84,
  idleX: 0,
  idleY: -6,
  actionScale: 1.16,
  actionX: 0,
  actionY: -12,
};
