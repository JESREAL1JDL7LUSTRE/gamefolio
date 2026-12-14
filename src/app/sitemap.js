import { games } from '../games.js';
import { siteUrl } from '../site-url.js';

export default function sitemap() {
  if (!siteUrl) return [];

  return ['/', '/games', ...games.map(({ id }) => `/games/${id}`)]
    .map((path) => ({ url: `${siteUrl}${path}` }));
}
