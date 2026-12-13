const id = 'your-game-slug';
const media = `/${id}`;

export const gameEntry = {
  id,
  title: 'Game title',
  titleLines: ['Game title'],
  // Use a sourced wordmark in place of titleLines where it defines the title.
  // titleArtwork: { src: `${media}/title.webp`, width: 1200, height: 400, source: 'https://…' },
  studio: 'Developer',
  genre: 'Genre',
  release: 'Release date',
  platforms: 'Platforms',
  tagline: 'One line about the game',
  theme: {
    '--canvas': '#181a1e',
    '--surface': '#252932',
    '--paper': '#f5f1e8',
    '--muted': '#c1beb7',
    '--accent': '#f0a17f',
    '--ink': '#15171a',
  },
  scene: {
    atmosphere: '', // Set the registered particle motif for the whole game page.
    effect: '', // Set the registered first-scroll effect for this game.
    layers: [
      { role: 'environment', src: `${media}/environment.webp`, depth: 8 },
      { role: 'middle', src: `${media}/middle.webp`, depth: 19 },
      { role: 'subject', src: `${media}/subject.webp`, depth: 37 },
    ],
  },
  journal: {
    backdrop: `${media}/journal.webp`,
    artwork: '',
    credit: 'Journal backdrop credit',
    theme: {
      '--canvas': '#eee9df',
      '--surface': '#e0dbd1',
      '--paper': '#242726',
      '--muted': '#575b57',
      '--accent': '#7c4836',
      '--line': '#24272642',
    },
  },
  overview: {
    title: 'A heading for this world',
    description: 'A short introduction to the setting and what brings the player there.',
  },
  gallery: [
    { title: 'First location', description: 'What makes this place distinct.', src: `${media}/world-01.webp`, alt: 'Describe the first image.' },
    { title: 'Second location', description: 'Show a different part of the world.', src: `${media}/world-02.webp`, alt: 'Describe the second image.' },
    { title: 'Game mechanic', description: 'Explain one action or system that matters.', src: `${media}/world-03.webp`, alt: 'Describe the third image.' },
    { title: 'Another world detail', description: 'Add a verified detail the earlier slides do not cover.', src: `${media}/world-04.webp`, alt: 'Describe the fourth image.' },
  ],
  castTitle: 'Meet the cast',
  cast: [
    { id: 'protagonist', name: 'Protagonist', role: 'Role in the story', description: 'What drives the protagonist.', portrait: `${media}/protagonist.webp`, source: '' },
    { id: 'antagonist', name: 'Antagonist', role: 'Role in the story', description: 'Why they oppose the protagonist.', portrait: `${media}/antagonist.webp`, source: '' },
    { id: 'supporting-one', name: 'Supporting character', role: 'Role in the story', description: 'Their part in the story.', portrait: `${media}/supporting-one.webp`, source: '' },
    { id: 'supporting-two', name: 'Supporting character', role: 'Role in the story', description: 'Their part in the story.', portrait: `${media}/supporting-two.webp`, source: '' },
  ],
  trailer: '',
  official: '',
  artwork: '',
};

export const gameRoster = {
  protagonist: 'Protagonist',
  categories: ['Action RPG'],
  accent: '#f0a17f',
  secondary: '#a65b46',
  // Credit the existing artwork or frame showing the character in action.
  actionSrc: `${media}/action.webp`,
  idleScale: 1.12,
  idleX: 0,
  idleY: 4,
  actionScale: 1.4,
  actionX: 0,
  actionY: -7,
};
