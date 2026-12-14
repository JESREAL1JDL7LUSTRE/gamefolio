import { LandingPage } from '../landing-page';
import { games, getGameBySlug, getRosterMeta, homeFavoriteIds, rosterCategories } from '../games';
import { JsonLd } from '../json-ld';
import { pageMetadata } from '../page-metadata';

export const metadata = pageMetadata({
  path: '/',
  title: { absolute: 'JSRL - Gamefolio' },
  description: 'Browse my favorite games, explore their worlds and characters, and find my gameplay recordings on YouTube.',
});

export default function Home() {
  const favorites = homeFavoriteIds.map(getGameBySlug).filter(Boolean).slice(0, 5);
  const shelves = rosterCategories.slice(1).map((genre) => ({
    genre,
    games: games.filter(({ id }) => getRosterMeta(id).categories.includes(genre)),
  }));

  const url = metadata.alternates?.canonical;
  return (
    <>
      {url && <JsonLd data={{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'Gamefolio', url }} />}
      <LandingPage favorites={favorites} shelves={shelves} />
    </>
  );
}
