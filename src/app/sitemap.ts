import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/content/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: '', priority: 1.0 },
    { path: '/work/paanch-minit', priority: 0.9 },
    { path: '/audit', priority: 0.9 },
    { path: '/contact', priority: 0.8 },
    { path: '/privacy', priority: 0.2 },
    { path: '/terms', priority: 0.2 },
  ];

  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${SITE_CONFIG.url}${route.path}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: route.priority,
  }));
}
