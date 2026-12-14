import { siteUrl } from '../site-url.js';

export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: siteUrl ? `${siteUrl}/sitemap.xml` : undefined,
  };
}
