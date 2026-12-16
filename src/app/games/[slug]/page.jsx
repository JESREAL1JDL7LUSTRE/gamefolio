import { notFound } from 'next/navigation';
import { Montserrat, Playfair_Display, Saira_Condensed, Shippori_Mincho, Syne } from 'next/font/google';
import { GameExperience } from '../../../game-experience';
import { games, getGameBySlug } from '../../../games';
import { JsonLd } from '../../../json-ld';
import { pageMetadata } from '../../../page-metadata';
import playDiary from '../../../play-diary.json';
import { siteUrl } from '../../../site-url';

const shipporiMincho = Shippori_Mincho({
  weight: ['600', '800'],
  variable: '--font-sekiro',
  display: 'swap',
  preload: false,
});

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-bond',
  display: 'swap',
  preload: false,
});

const syne = Syne({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-split-fiction',
  display: 'swap',
  preload: false,
});

const sairaCondensed = Saira_Condensed({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-helldivers',
  display: 'swap',
  preload: false,
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['600', '800'],
  variable: '--font-syndicate',
  display: 'swap',
  preload: false,
});

const routeFontClasses = {
  'sekiro-shadows-die-twice': shipporiMincho.variable,
  '007-first-light': montserrat.variable,
  'split-fiction': syne.variable,
  'helldivers-2': sairaCondensed.variable,
  'assassins-creed-syndicate': playfairDisplay.variable,
};

async function gameForRoute(params) {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) notFound();
  return game;
}

export function generateStaticParams() {
  return games.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }) {
  const { id, title, tagline, gallery } = await gameForRoute(params);
  return pageMetadata({
    path: `/games/${id}`,
    title,
    description: `${title} on Gamefolio. ${tagline}`,
    image: gallery[0],
  });
}

export default async function GamePage({ params }) {
  const game = await gameForRoute(params);
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: game.title,
    url: siteUrl ? `${siteUrl}/games/${game.id}` : undefined,
    about: {
      '@type': 'VideoGame',
      name: game.title,
      url: game.official,
      description: game.overview.description,
      genre: game.genre,
      gamePlatform: game.platforms,
    },
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <GameExperience key={game.id} game={game} diary={playDiary[game.id]} className={routeFontClasses[game.id]} />
    </>
  );
}
