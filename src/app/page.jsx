import { LandingPage } from '../landing-page';
import { games, getGameBySlug, getRosterMeta, homeFavoriteIds, rosterCategories } from '../games';

export const metadata = {
  title: { absolute: 'JSRL - Gamefolio' },
  description: "My favorite games and a diary of what I've played.",
};

export default function Home() {
  const favorites = homeFavoriteIds.map(getGameBySlug).filter(Boolean).slice(0, 5);
  const shelves = rosterCategories.slice(1).map((genre) => ({
    genre,
    games: games.filter(({ id }) => getRosterMeta(id).categories.includes(genre)),
  }));

  return <LandingPage favorites={favorites} shelves={shelves} />;
}
