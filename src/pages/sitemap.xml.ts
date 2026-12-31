import type { APIRoute } from 'astro';
import { siteUrl } from '../data/site';
import { updates } from '../data/updates';

/**
 * Public, indexable pages only. No 404 page, no redirects, no development
 * URLs, and no sample-only School Updates articles.
 */
const staticPaths = [
  '/',
  '/about/',
  '/academics/',
  '/fees/',
  '/results/',
  '/school-information/',
  '/choosing-a-school/',
  '/updates/',
  '/admissions/',
  '/contact/',
];

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = () => {
  const articlePaths = updates
    .filter((update) => !update.isSample)
    .map((update) => `/updates/${update.slug}/`);

  const paths = [...staticPaths, ...articlePaths];

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...paths.map((path) => {
      const loc = escapeXml(new URL(path, `${siteUrl}/`).href);
      return `  <url>\n    <loc>${loc}</loc>\n  </url>`;
    }),
    '</urlset>',
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
