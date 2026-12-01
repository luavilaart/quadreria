import type { Language } from "@/i18n/taxonomy";
import { absoluteUrl, SITE_URL } from "./locale";

export const DEFAULT_OG_IMAGE = `${SITE_URL}/og/default.jpg`;

export type PublicHeadOptions = {
  title: string;
  description: string;
  path: string;
  /** Alternate language path (e.g. "/es/nosotros" when path is "/about"). */
  altPath?: string;
  lang: Language;
  ogTitle?: string;
  ogDescription?: string;
  ogType?: "website" | "profile" | "product" | "article";
  /** Absolute https:// image URL; falls back to DEFAULT_OG_IMAGE. */
  image?: string | null;
  /** Pass true for "noindex", or a specific directive like "noindex,follow". */
  robots?: string;
  /** JSON-LD script payloads (serialized strings). */
  jsonLd?: Array<string | null | undefined>;
};

export function publicHead(opts: PublicHeadOptions) {
  const canonical = absoluteUrl(opts.path);
  const ogImage =
    opts.image && opts.image.startsWith("https://") ? opts.image : DEFAULT_OG_IMAGE;
  const isDefaultImage = ogImage === DEFAULT_OG_IMAGE;
  const ogTitle = opts.ogTitle ?? opts.title;
  const ogDescription = opts.ogDescription ?? opts.description;

  const meta: Array<Record<string, string>> = [
    { title: opts.title },
    { name: "description", content: opts.description },
    { property: "og:title", content: ogTitle },
    { property: "og:description", content: ogDescription },
    { property: "og:type", content: opts.ogType ?? "website" },
    { property: "og:url", content: canonical },
    { property: "og:locale", content: opts.lang === "es" ? "es_HN" : "en_US" },
    { property: "og:image", content: ogImage },
    ...(isDefaultImage
      ? [
          { property: "og:image:width", content: "1200" },
          { property: "og:image:height", content: "630" },
        ]
      : []),
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: ogImage },
  ];

  if (opts.robots) {
    meta.push({ name: "robots", content: opts.robots });
  }

  const links: Array<{ rel: string; href: string; hrefLang?: string }> = [
    { rel: "canonical", href: canonical },
  ];

  if (opts.altPath) {
    const altUrl = absoluteUrl(opts.altPath);
    const enUrl = opts.lang === "en" ? canonical : altUrl;
    const esUrl = opts.lang === "es" ? canonical : altUrl;
    links.push(
      { rel: "alternate", hrefLang: "en", href: enUrl },
      { rel: "alternate", hrefLang: "es", href: esUrl },
      { rel: "alternate", hrefLang: "x-default", href: enUrl },
    );
  }

  const scripts = (opts.jsonLd ?? [])
    .filter((x): x is string => typeof x === "string" && x.length > 0)
    .map((children) => ({ type: "application/ld+json", children }));

  return {
    meta,
    links,
    ...(scripts.length > 0 ? { scripts } : {}),
  };
}

export function noindexHead(title: string, description: string) {
  const fullTitle = title.includes("quadreria") ? title : `${title} · quadreria`;
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: DEFAULT_OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:image", content: DEFAULT_OG_IMAGE },
    ],
  };
}

export const pageHead = (title: string, description: string) => ({
  meta: [
    { title: `${title} · quadreria` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} · quadreria` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});
