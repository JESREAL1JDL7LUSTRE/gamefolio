const id = 'batman-arkham-knight';
const media = `/${id}`;
const gallery = 'https://thegameextras.com/game/batman-arkham-knight/screenshots/';
const photoAlbum = 'https://wcrobinson.org/2018/01/28/gaming-photo-album-batman-arkham-knight/';

export const batmanArkhamKnight = {
  id,
  title: 'Batman: Arkham Knight',
  titleArtwork: {
    src: `${media}/title.webp`,
    width: 1284,
    height: 557,
    source: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/208650/logo_2x.png',
  },
  studio: 'Rocksteady Studios',
  genre: 'Action-Adventure',
  release: 'June 23, 2015',
  platforms: 'PC · PlayStation · Xbox · Switch',
  tagline: 'Gotham has emptied for Halloween. Batman stays behind to face Scarecrow and an army that knows how he fights.',
  theme: {
    '--canvas': '#10161d',
    '--surface': '#1b2631',
    '--paper': '#f3f3ee',
    '--muted': '#acbbcb',
    '--accent': '#f4cd8c',
    '--ink': '#10161d',
  },
  scene: {
    atmosphere: 'gotham-rain',
    effect: 'bat-signal',
    // Rocksteady’s gliding key art, isolated in the FreePNGimg copy of the cover pose.
    glideSrc: `${media}/glide.webp`,
    layers: [
      // Gotham skyline captured by WCRobinson. The Bat-Signal crop is by Xenolith3D on Flickr.
      { role: 'environment', src: `${media}/environment.webp`, depth: 7 },
      { role: 'middle', src: `${media}/signal.webp`, depth: 17 },
      { role: 'subject', src: `${media}/subject.webp`, depth: 36 },
    ],
  },
  journal: {
    backdrop: `${media}/journal.webp`,
    artwork: gallery,
    credit: 'Gotham City skyline · Rocksteady promotional art',
    theme: {
      '--canvas': '#14191f',
      '--surface': '#202831',
      '--paper': '#f0eee6',
      '--muted': '#b3bdc8',
      '--accent': '#f0ca89',
      '--line': '#abbccc50',
    },
  },
  overview: {
    title: 'Gotham after the evacuation',
    description: 'The streets empty, but the city keeps running. Searchlights sweep over the islands, Oracle follows the trouble from her Clock Tower, and the Batmobile takes the roads Batman can’t reach from the rooftops.',
  },
  gallery: [
    {
      title: 'The Bat-Signal',
      description: 'Commissioner Gordon and Batman meet on the roof. Below them, the GCPD is still taking calls.',
      src: `${media}/world-signal.webp`,
      alt: 'Batman and Commissioner Gordon stand beside the lit Bat-Signal on a Gotham rooftop.',
    },
    {
      title: 'Down between the towers',
      description: 'A dive builds speed for the next stretch of glide. Rooftops and narrow alleys become part of the same route.',
      src: `${media}/world-glide.webp`,
      alt: 'Batman dives between the illuminated sides of two tall Gotham buildings.',
    },
    {
      title: 'The Batmobile',
      description: 'The same car that roars down an empty avenue can turn in place to face a street full of militia drones.',
      src: `${media}/world-batmobile.webp`,
      alt: 'The Batmobile faces the viewer on a wet road with its headlights blazing.',
    },
    {
      title: 'Chinatown',
      description: 'Neon still lights the shopfronts. Between those pools of light, the streets offer plenty of cover for an ambush.',
      src: `${media}/world-chinatown.webp`,
      alt: 'Batman takes down a thug under bright Chinatown signs in the rain.',
    },
    {
      title: 'The Clock Tower',
      description: 'From the tower, Oracle tracks sightings and helps Batman work out where Scarecrow is going.',
      src: `${media}/world-clock-tower.webp`,
      alt: 'Barbara Gordon and Batman study a wall of displays in the Clock Tower.',
    },
    {
      title: 'The Arkham Knight’s militia',
      description: 'The militia locks down the bridges and rooftops. Its commander has studied Batman closely enough to anticipate his next move.',
      src: `${media}/world-militia.webp`,
      alt: 'The armored Arkham Knight leaps toward Batman against a stormy Gotham skyline.',
    },
  ],
  castTitle: 'Gotham’s last line',
  cast: [
    {
      id: 'batman',
      name: 'Batman',
      role: 'Bruce Wayne',
      description: 'Bruce has a whole city to cross in one night. He’s used to working from the shadows, but this time the people closest to him are already in Scarecrow’s sights.',
      portrait: `${media}/batman.webp`,
      source: gallery,
      sourceLabel: 'Rocksteady · Publisher screenshot',
    },
    {
      id: 'scarecrow',
      name: 'Scarecrow',
      role: 'Jonathan Crane',
      description: 'Scarecrow threatens Gotham into evacuating and gathers its criminals under one plan. He wants the city to see what frightens Batman himself.',
      portrait: `${media}/scarecrow.webp`,
      source: 'https://pics.alphacoders.com/pictures/view/582705',
      sourceLabel: 'Rocksteady cinematic still · Alpha Coders',
    },
    {
      id: 'oracle',
      name: 'Oracle',
      role: 'Barbara Gordon',
      description: 'Barbara keeps watch over Gotham from the Clock Tower. Her leads get Batman to the right rooftops, and her disappearance changes the course of his night.',
      portrait: `${media}/oracle.webp`,
      source: photoAlbum,
      sourceLabel: 'Rocksteady cinematic still · WCRobinson',
    },
    {
      id: 'nightwing',
      name: 'Nightwing',
      role: 'Dick Grayson',
      description: 'The first Robin returns from Blüdhaven to follow Penguin’s weapons shipments. With Batman, he can pick up a fight in the middle of the other’s combo.',
      portrait: `${media}/nightwing.webp`,
      source: 'https://www.gamesradar.com/batman-arkham-knight-robin-nightwing-catwoman-dualplay/',
      sourceLabel: 'Rocksteady trailer still · GamesRadar',
    },
  ],
  trailer: 'https://www.youtube.com/watch?v=JeGAQXY2FzI',
  official: 'https://www.dc.com/games/batman-arkham-knight-2015',
  artwork: gallery,
};

export const batmanArkhamKnightRoster = {
  protagonist: 'Bruce Wayne',
  categories: ['Action-Adventure', 'Open-World', 'Stealth'],
  accent: '#f4ce8d',
  secondary: '#91bfea',
  // Forward lunge from Rocksteady’s Batmobile key art, using the uncropped VHV copy for the cape.
  actionSrc: `${media}/action.webp`,
  idleScale: 1.28,
  idleX: 0,
  idleY: -5,
  actionScale: 1.38,
  actionX: -5,
  actionY: 2,
};
