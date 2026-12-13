const id = 'warhammer-40000-space-marine-2';
const media = `/${id}`;
const focus = 'https://www.focus-entmt.com/en/games/warhammer-40000-space-marine-2';
const xbox = 'https://www.xbox.com/en-PH/games/store/warhammer-40000-space-marine-2/9n9pczwhvp2l';
const steam = 'https://store.steampowered.com/app/2183900/Warhammer_40000_Space_Marine_2/';
const campaign = 'https://community.focus-entmt.com/focus-entertainment/space-marine-2/votes/6-which-part-of-the-campaign-was-the-most-striking-to-you';

export const spaceMarine2 = {
  id,
  title: 'Warhammer 40,000: Space Marine 2',
  titleArtwork: { src: `${media}/title.webp`, width: 500, height: 158, source: focus },
  studio: 'Saber Interactive',
  genre: 'Third-person shooter',
  release: 'September 9, 2024',
  platforms: 'PC · PS5 · Xbox Series X|S',
  tagline: 'Lieutenant Titus returns to the Ultramarines as a Tyranid hive fleet descends on the Recidious System.',
  theme: {
    '--canvas': '#080e19',
    '--surface': '#101b2b',
    '--paper': '#f3ebd9',
    '--muted': '#b8c7d8',
    '--accent': '#edc684',
    '--ink': '#0a101b',
  },
  scene: {
    atmosphere: 'warp-embers',
    effect: 'warp-breach',
    layers: [
      { role: 'environment', src: `${media}/environment.webp`, depth: 7, source: steam },
      { role: 'middle', src: `${media}/rift.webp`, depth: 24, source: focus },
      { role: 'subject', src: `${media}/subject.webp`, depth: 44, source: xbox },
    ],
  },
  journal: {
    backdrop: `${media}/environment.webp`,
    artwork: steam,
    credit: 'Battlefield backdrop · Official Steam screenshots',
    theme: {
      '--canvas': '#080e19',
      '--surface': '#101b2b',
      '--paper': '#f3ebd9',
      '--muted': '#b8c7d8',
      '--accent': '#edc684',
      '--line': '#b69c714d',
    },
  },
  overview: {
    title: 'The Recidious campaign',
    description: 'On Kadaku, the Tyranids press through the jungle. In the hive city of Avarax, a fight for the streets gives way to a hunt for the Aurora device. The trail ends on Demerium, where the Thousand Sons tear open the sky.',
  },
  gallery: [
    { title: 'Demerium', description: 'The Aurora device opens a Warp rift above the ruins of a Necron tomb world.', src: `${media}/world-demerium.webp`, alt: 'A helmeted Ultramarine grips a bolter beside the blue Warp rift.', source: focus },
    { title: 'The Tyranid swarm', description: 'Hormagaunts close the distance in packs, forcing the squad to switch between bolter fire and melee.', src: `${media}/world-swarm.webp`, alt: 'Ultramarines take on a mass of Tyranids in a ruined city.', source: focus },
    { title: 'Avarax', description: 'The hive city’s processional avenues and vaulted halls become corridors of fire.', src: `${media}/world-avarax.webp`, alt: 'An Ultramarine braces a chainsword above Tyranids among the towers of a hive city.', source: steam },
    { title: 'Kadaku', description: 'The jungle hides Lictors and leaves few clear sightlines for the Imperial defenders.', src: `${media}/world-kadaku.webp`, alt: 'Green light falls through the vines and canopy of the Kadaku jungle.', source: 'https://steamlvlup.com/gameinfo/2183900' },
    { title: 'The Thousand Sons', description: 'Tzeentch’s sorcerers turn the fighting toward Project Aurora and the power it can release.', src: `${media}/world-chaos.webp`, alt: 'Rubric Marines advance through a ruined hall.', source: 'https://www.windowscentral.com/gaming/warhammer-40000-space-marine-2-list-of-all-enemies-and-bosses-so-far' },
  ],
  castTitle: 'Brothers and heretics',
  cast: [
    { id: 'titus', name: 'Demetrian Titus', role: 'Ultramarines lieutenant', description: 'After serving with the Deathwatch, Titus returns to the Second Company and leads Squad Damocles into the Tyranid invasion.', portrait: `${media}/titus.webp`, source: 'https://www.eurogamer.de/warhammer-40k-space-marine-2-erscheint-diesen-winter-mit-kampagnen-koop', sourceLabel: 'Campaign trailer still' },
    { id: 'imurah', name: 'Imurah', role: 'Thousand Sons sorcerer lord', description: 'The sorcerer exploits Project Aurora to open a path into the Warp and settle his score with the Ultramarines.', portrait: `${media}/imurah.webp`, source: 'https://www.sportskeeda.com/esports/how-complete-voidsong-campaign-mission-warhammer-40k-space-marine-2', sourceLabel: 'Voidsong cinematic still' },
    { id: 'chairon', name: 'Meduras Chairon', role: 'Ultramarines battle-brother', description: 'Chairon fights alongside Titus and Gadriel. The return of the Thousand Sons makes the campaign personal for the survivor of Calth.', portrait: `${media}/chairon.webp`, source: 'https://mein-mmo.de/warhammer-40000-space-marine-2-acheran-chairon-schicksal/', sourceLabel: 'Campaign cinematic still' },
    { id: 'gadriel', name: 'Valorem Gadriel', role: 'Ultramarines sergeant', description: 'A disciplined sergeant from Talassar, Gadriel follows Titus into battle while questioning his history with the Inquisition.', portrait: `${media}/gadriel.webp`, source: campaign, sourceLabel: 'Focus Entertainment campaign still' },
  ],
  trailer: 'https://www.youtube.com/watch?v=5tqDxvpzsKM',
  official: focus,
  artwork: xbox,
};

export const spaceMarine2Roster = {
  protagonist: 'Demetrian Titus',
  categories: ['Third-Person Shooter', 'Action-Adventure'],
  accent: '#edc684',
  secondary: '#749fff',
  // The Focus rift is composited over the same Steam scenery as the detail page.
  environmentSrc: `${media}/roster-rift.webp`,
  // Focus Entertainment’s Embody a Space Marine key art shows the alternate helmeted pose.
  actionSrc: `${media}/action.webp`,
  idleScale: 1.34,
  idleX: 3,
  idleY: -11,
  actionScale: 1.8,
  actionX: 15,
  actionY: -7,
};
