import { siteUrl } from './site-url.js';

export function pageMetadata({ path, title, description, image }) {
  const url = siteUrl ? `${siteUrl}${path}` : undefined;

  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      type: 'website',
      siteName: 'Gamefolio',
      title,
      description,
      url,
      images: url && image ? [{ url: image.src, alt: image.alt }] : undefined,
    },
  };
}
