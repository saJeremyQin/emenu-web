import type { MetadataRoute } from 'next';

import { PAGES, SITE_URL } from '@/lib/site';

// output: 'export' builds this once into out/sitemap.xml
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((page) => ({
    url: page.path === '/' ? SITE_URL : `${SITE_URL}${page.path}`,
    ...(page.lastModified && { lastModified: page.lastModified }),
    priority: page.priority,
  }));
}
