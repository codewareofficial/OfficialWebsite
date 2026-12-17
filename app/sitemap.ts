import type { MetadataRoute } from 'next';

const routes = ['/', '/team', '/events', '/blog'];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!siteUrl) return [];

  const origin = new URL(siteUrl);
  return routes.map((route) => ({
    url: new URL(route, origin).toString(),
  }));
}
