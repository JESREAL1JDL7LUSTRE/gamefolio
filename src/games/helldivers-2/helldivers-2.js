const id = 'helldivers-2';
const media = `/${id}`;
const psOfficial = 'https://www.playstation.com/en-us/games/helldivers-2/';
const steamStore = 'https://store.steampowered.com/app/553850/HELLDIVERS_2/';
const wikiBase = 'https://helldivers.wiki.gg/wiki';

export const helldivers2 = {
  id,
  title: 'Helldivers 2',
  titleLines: ['Helldivers', '2'],
  titleArtwork: {
    src: `${media}/title.webp`,
    width: 1369,
    height: 526,
    source: psOfficial,
  },
  studio: 'Arrowhead Game Studios',
  genre: 'Co-op Third-Person Shooter',
  release: 'February 8, 2024',
  platforms: 'PC · PS5 · Xbox Series X|S',
  tagline: 'Dive from orbit in four-player squads to spread Managed Democracy with catastrophic orbital firepower.',
  theme: {
    '--canvas': '#0a0c0e',
    '--surface': '#14181d',
    '--paper': '#f5f2e6',
    '--muted': '#aeb6bf',
    '--accent': '#ffe700',
    '--ink': '#0a0c0e',
  },
  scene: {
    atmosphere: 'orbital-embers',
    effect: 'orbital-drop',
    layers: [
      { role: 'environment', src: `${media}/environment.webp`, depth: 7, source: psOfficial },
      { role: 'middle', src: `${media}/middle.webp`, depth: 22, source: `${wikiBase}/Super_Destroyer` },
      { role: 'subject', src: `${media}/subject-salute.webp`, depth: 42, source: `${wikiBase}/Helldivers` },
    ],
  },
  journal: {
    backdrop: `${media}/environment.webp`,
    artwork: psOfficial,
    credit: 'Galactic War key art · Arrowhead Game Studios / Sony Interactive Entertainment',
    theme: {
      '--canvas': '#0a0c0e',
      '--surface': '#13171c',
      '--paper': '#f5f2e6',
      '--muted': '#b0b8c1',
      '--accent': '#ffe700',
      '--line': '#ffe70033',
    },
  },
  overview: {
    title: 'The Second Galactic War',
    description: 'Helldivers 2 drops four-player squads from orbiting Super Destroyers straight into contested alien worlds. Armed with customizable loadouts and directional Stratagem codes, every mission balances coordinated firepower against friendly fire.',
  },
  gallery: [
    {
      title: 'Super Destroyer Fleet',
      description: 'Every mission begins aboard an orbiting Super Destroyer, staging Hellpod drops and orbital barrages across contested sectors.',
      src: `${media}/world-super-destroyer.webp`,
      alt: 'A fleet of Super Destroyers holds high orbit above the clouds of Mastia.',
      source: `${wikiBase}/Super_Destroyer`,
    },
    {
      title: 'The Terminid Front',
      description: 'Acid-spitting Bile Titans and relentless swarms erupt from underground breaches across spore-choked frontier worlds.',
      src: `${media}/world-terminid-front.webp`,
      alt: 'A towering Bile Titan vents green acid above smaller Terminids in a misty marsh.',
      source: steamStore,
    },
    {
      title: 'The Automaton Front',
      description: 'Armored Automaton dropships and red-eyed war machines turn frozen ridges into relentless crossfire corridors.',
      src: `${media}/world-automaton-front.webp`,
      alt: 'A Helldiver fires at an exploding Automaton dropship falling across a snowy mountain ridge.',
      source: steamStore,
    },
    {
      title: 'The Illuminate Invasion',
      description: 'Towering Harvesters and hordes of Voteless advance through ruined colonies under violet plasma beams.',
      src: `${media}/world-illuminate-invasion.webp`,
      alt: 'Three-legged Illuminate Harvesters march behind Voteless crowds down a smoke-filled street.',
      source: psOfficial,
    },
    {
      title: 'Heart of Democracy',
      description: 'When the war reaches Super Earth’s megacities, squads defend orbital cannons beneath burning crimson skies.',
      src: `${media}/world-extraction.webp`,
      alt: 'An armored vehicle defends a Super Earth skyscraper avenue under an orange siege sky.',
      source: `${wikiBase}/Heart_of_Democracy`,
    },
    {
      title: 'Danger Close Stratagems',
      description: 'Keying directional Stratagem codes calls down Eagle 500kg bombs and orbital strikes directly onto overrun trenches.',
      src: `${media}/world-stratagems.webp`,
      alt: 'Helldivers fight through deep snow beside massive orange orbital fireballs.',
      source: steamStore,
    },
  ],
  castTitle: 'Enlisted, airborne, and hostile',
  cast: [
    {
      id: 'helldiver',
      name: 'The Helldiver',
      role: 'Super Earth Elite Shock Trooper',
      description: 'Clad in B-01 Tactical armor and launched in a Hellpod straight into enemy territory, each diver trades thin margins for overwhelming orbital authority.',
      portrait: `${media}/cast-helldiver.webp`,
      source: steamStore,
      sourceLabel: 'Official Steam combat still',
    },
    {
      id: 'enemies-of-super-earth',
      name: 'Enemies of Super Earth',
      role: 'Principal Antagonists · Terminids, Automatons & Illuminate',
      description: 'Three relentless threats besiege Managed Democracy across the galaxy—ravenous Terminid swarms, the cybernetic Automaton legions of Cyberstan, and the enigmatic Illuminate armada.',
      portrait: `${media}/cast-enemies.webp`,
      source: psOfficial,
      sourceLabel: 'Official faction key art · Terminids, Automatons & Illuminate',
    },
    {
      id: 'general-brasch',
      name: 'General Brasch',
      role: 'Super Earth Tactical Legend',
      description: 'The booming voice behind "Brasch Tactics" and recruitment posters across the galaxy, dispensing heroic survival doctrine between planetary drops.',
      portrait: `${media}/cast-general-brasch.webp`,
      source: `${wikiBase}/General_Brasch`,
      sourceLabel: 'Official Super Earth recruitment poster',
    },
    {
      id: 'eagle-one',
      name: 'Eagle-1',
      role: 'Close Air Support Pilot',
      description: 'Stationed in the Super Destroyer hangar between re-arms, Eagle-1 answers every beacon in seconds with napalm, cluster bombs, and 500kg payloads.',
      portrait: `${media}/cast-eagle-one.webp`,
      source: `${wikiBase}/Eagle`,
      sourceLabel: 'Super Destroyer hangar frame',
    },
  ],
  trailer: 'https://www.youtube.com/watch?v=22rg3bHqSVc',
  official: psOfficial,
  artwork: psOfficial,
};

export const helldivers2Roster = {
  protagonist: 'The Helldiver',
  categories: ['Third-Person Shooter'],
  accent: '#ffe700',
  secondary: '#ff5b1f',
  // Official Steam App 553850 combat screenshot ss_2 showing a B-01 Tactical Helldiver aiming down sights.
  actionSrc: `${media}/action-aim.webp`,
  idleScale: 0.92,
  idleX: 4,
  idleY: 2,
  actionScale: 1.48,
  actionX: 6,
  actionY: -8,
};
