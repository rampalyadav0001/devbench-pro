import type { MetadataRoute } from 'next';
import { DEV_TOOLS, SITE } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ['', '/guides', '/about', '/contact', '/privacy-policy', '/terms', '/disclaimer'];
  const all = [...staticRoutes, ...DEV_TOOLS.map((t) => t.href)];
  return all.map((route) => ({
    url: `${SITE.url}${route || '/'}`,
    lastModified: new Date(SITE.updatedDate),
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : route.startsWith('/tools/') ? 0.9 : 0.6,
  }));
}
