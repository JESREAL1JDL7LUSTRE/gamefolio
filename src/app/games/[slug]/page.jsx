import { notFound } from 'next/navigation';
import { Shippori_Mincho } from 'next/font/google';
import { GameExperience } from '../../../game-experience';
import { games, getGameBySlug } from '../../../games';
import playDiary from '../../../play-diary.json';

const shipporiMincho = Shippori_Mincho({
  weight: ['600', '800'],
  variable: '--font-sekiro',
  display: 'swap',
  preload: false,
});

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
  const { title } = await gameForRoute(params);
  return { title, description: `Explore ${title} on Gamefolio, a personal game diary.` };
}

export default async function GamePage({ params }) {
  const game = await gameForRoute(params);
  return <GameExperience key={game.id} game={game} diary={playDiary[game.id]} className={game.id === 'sekiro-shadows-die-twice' ? shipporiMincho.variable : undefined} />;
}
