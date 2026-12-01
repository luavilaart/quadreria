import type { Gallery } from "./gallery";
import { activeEntries, type TaxonomyEntry } from "@/data/taxonomy";
import { absoluteUrl, localePath } from "./locale";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function formatLastmod(raw: unknown): string | undefined {
  if (typeof raw !== "string" || !raw.trim()) return undefined;
  const date = new Date(raw);
  if (Number.isNaN(date.getTime())) return undefined;
  return date.toISOString().slice(0, 10);
}

function urlEntry(enPath: string, esPath: string, lastmod?: string): string[] {
  const enUrl = escapeXml(absoluteUrl(enPath));
  const esUrl = escapeXml(absoluteUrl(esPath));
  const alternates = [
    `    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />`,
    `    <xhtml:link rel="alternate" hreflang="es" href="${esUrl}" />`,
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${enUrl}" />`,
  ].join("\n");
  const mod = lastmod ? `\n    <lastmod>${escapeXml(lastmod)}</lastmod>` : "";
  return [
    `  <url>\n    <loc>${enUrl}</loc>${mod}\n${alternates}\n  </url>`,
    `  <url>\n    <loc>${esUrl}</loc>${mod}\n${alternates}\n  </url>`,
  ];
}

export function buildSitemapXml(gallery: Gallery & { taxonomy: TaxonomyEntry[] }, staticPaths: string[], router?: AnyRouter): string {
  const entries: string[] = [];
  function appendPair(enPath: string, esPath: string, lastmod?: string) {
    if (router) {
      for (const path of [enPath, esPath]) {
        const match = router.matchRoutes(path).at(-1);
        const route = match ? router.routesById[match.routeId] : undefined;
        if (!route || !isSitemapRouteIncluded(route) || !isSafeSitemapPath(path)) return;
      }
    }
    entries.push(...urlEntry(enPath, esPath, lastmod));
  }

  const pairs = new Map<string, string>();
  for (const path of staticPaths) {
    const enPath = localePath(path, 'en', gallery.taxonomy);
    const esPath = localePath(path, 'es', gallery.taxonomy);
    pairs.set(enPath, esPath);
  }
  for (const [enPath, esPath] of pairs) appendPair(enPath, esPath);

  const mediums = activeEntries(gallery.taxonomy, "medium");
  for (const m of mediums) {
    appendPair(`/mediums/${m.slug}`, `/es/medios/${m.slug_es}`);
    const specs = activeEntries(gallery.taxonomy, "specialty", m.id);
    for (const s of specs) {
      appendPair(`/mediums/${m.slug}/${s.slug}`, `/es/medios/${m.slug_es}/${s.slug_es}`);
    }
  }

  for (const artist of gallery.artists) {
    if (artist.sample) continue;
    const lastmod = formatLastmod(
      (artist as { updated_at?: string }).updated_at,
    );
    appendPair(`/a/${artist.handle}`, `/es/a/${artist.handle}`, lastmod);
  }

  for (const piece of gallery.pieces) {
    if (piece.sample || gallery.artists.find(a => a.handle === piece.artist)?.sample || piece.review_status !== "approved") continue;
    const lastmod = formatLastmod(
      (piece as { updated_at?: string }).updated_at,
    );
    appendPair(
        `/a/${piece.artist}/p/${piece.id}`,
        `/es/a/${piece.artist}/p/${piece.id}`,
        lastmod,
    );
  }

  for (const event of gallery.events) {
    if (event.sample || gallery.artists.find(a => a.handle === event.artist)?.sample) continue;
    const lastmod = formatLastmod(
      (event as { updated_at?: string }).updated_at,
    );
    appendPair(
        `/a/${event.artist}/e/${event.id}`,
        `/es/a/${event.artist}/e/${event.id}`,
        lastmod,
    );
  }

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    "</urlset>",
  ].join("\n");
}
// Router-derived inventory. Required decisions keep future routes from silently appearing in search.
import type { AnyRoute, AnyRouter, ParsedLocation } from '@tanstack/react-router';
declare module '@tanstack/react-router' {
  interface StaticDataRouteOption { sitemap: boolean | 'exclude-subtree'; }
}
export const sitemapRouteInventoryVersion = 1;
type RouteMatch = { routeParams: Record<string, unknown>; foundRoute?: AnyRoute; parseError?: unknown } | [AnyRoute[], Record<string, unknown>, AnyRoute | undefined];
export function isSitemapRouteIncluded(route: AnyRoute | undefined): boolean {
  if (!route || route.isRoot || route.options.staticData?.sitemap !== true) return false;
  for (let ancestor = route.parentRoute; ancestor; ancestor = ancestor.parentRoute) {
    if (ancestor.options.staticData?.sitemap === 'exclude-subtree') return false;
  }
  return true;
}
export function sitemapStaticPaths(router: AnyRouter): string[] {
  const paths = new Set<string>();
  for (const route of Object.values(router.routesById) as AnyRoute[]) {
    if (!isSitemapRouteIncluded(route) || /[$*]/.test(route.fullPath)) continue;
    const location = router.buildLocation({ to: route.fullPath });
    const path = sitemapPathForLocation(router, location, route.id);
    if (path !== undefined) paths.add(path);
  }
  return [...paths].sort();
}
export function sitemapPathForLocation(router: AnyRouter, location: Pick<ParsedLocation, 'pathname' | 'publicHref'>, routeId: string): string | undefined {
  if (!isSafeSitemapPath(location.pathname) || !isSafeSitemapPath(location.publicHref)) return undefined;
  const match = router.matchRoutes(location.pathname).at(-1);
  const foundRoute = match ? router.routesById[match.routeId] : undefined;
  return foundRoute?.id === routeId && isSitemapRouteIncluded(foundRoute)
    ? location.publicHref : undefined;
}
function isSafeSitemapPath(pathname: string): boolean {
  if (!pathname.startsWith('/') || pathname.startsWith('//') || /[?#\\]/.test(pathname)) return false;
  try { return decodeURI(new URL(pathname, 'https://sitemap.invalid').pathname) === decodeURI(pathname); } catch { return false; }
}
