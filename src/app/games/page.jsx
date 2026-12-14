import { GamesRoster } from '../../games-roster';
import { games } from '../../games';
import { JsonLd } from '../../json-ld';
import { pageMetadata } from '../../page-metadata';
import { siteUrl } from '../../site-url';

export const metadata = pageMetadata({
  path: '/games',
  title: 'Games Roster',
  description: 'Browse the Gamefolio roster by genre. Open a game for its world, character gallery, and play diary.',
});

export default function GamesPage() {
  const structuredData = siteUrl && {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: metadata.title,
    url: metadata.alternates.canonical,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: games.map(({ id, title }, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: title,
        url: `${siteUrl}/games/${id}`,
      })),
    },
  };

  return (
    <>
      {structuredData && <JsonLd data={structuredData} />}
      <GamesRoster games={games} />
    </>
  );
}
