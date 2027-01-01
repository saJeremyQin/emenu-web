import type { Metadata } from 'next';

// Site-wide settings shared by every page.
export const SITE_URL = 'https://emenu.au';
export const SITE_NAME = 'eMenu';
export const SITE_DESCRIPTION =
  'Table ordering for restaurants: waiters take orders on a phone or tablet, owners manage the menu, tables and staff online.';
// Shared by every page's openGraph: Next replaces a parent's openGraph object instead of
// merging it, so each page spreads this and adds its own url, title and description.
export const OPEN_GRAPH_BASE: NonNullable<Metadata['openGraph']> = {
  type: 'website',
  siteName: SITE_NAME,
  locale: 'en_AU',
  images: [{ url: '/og.png', width: 1200, height: 630, alt: 'eMenu: table ordering for restaurants' }],
};

export const ADMIN_URL = 'https://admin.emenu.au';
export const CONTACT_EMAIL = 'mooji.dev@gmail.com';

// Pages listed in sitemap.xml. lastModified: when the page's content last changed (the legal
// pages show the same date as "Last updated"); left out where it changes with each release.
export const PAGES: { path: string; lastModified?: string; priority: number }[] = [
  { path: '/', priority: 1 },
  { path: '/privacy', lastModified: '2026-12-04', priority: 0.3 },
  { path: '/terms', lastModified: '2026-12-04', priority: 0.3 },
];
