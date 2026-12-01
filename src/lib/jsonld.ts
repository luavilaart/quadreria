import type { Language } from "@/i18n/taxonomy";
import { liveSocials } from "./site-socials";
import { absoluteUrl, SITE_URL } from "./locale";
import { DEFAULT_OG_IMAGE } from "./head";

export function organizationJsonLd(): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "quadreria",
    url: SITE_URL,
    logo: `${SITE_URL}/favicon.svg`,
    email: "info@quadreria.art",
    areaServed: "Honduras",
    sameAs: liveSocials().map((s) => s.url),
  });
}

export function websiteJsonLd(lang: Language): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "quadreria",
    url: lang === "es" ? `${SITE_URL}/es` : `${SITE_URL}/`,
    inLanguage: lang === "es" ? "es-HN" : "en-US",
  });
}

export type BreadcrumbItem = { name: string; path: string };

export function breadcrumbJsonLd(items: BreadcrumbItem[]): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  });
}

export function pieceJsonLd(opts: {
  title: string;
  artistName: string;
  roomPath: string;
  piecePath: string;
  artform: string;
  image?: string | null;
  widthCm?: number | null;
  heightCm?: number | null;
  price: number;
  forSale: boolean;
  sold?: boolean;
}): string {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "VisualArtwork",
    name: opts.title,
    url: absoluteUrl(opts.piecePath),
    artform: opts.artform,
    creator: {
      "@type": "Person",
      name: opts.artistName,
      url: absoluteUrl(opts.roomPath),
    },
    image: opts.image && opts.image.startsWith("https://") ? opts.image : DEFAULT_OG_IMAGE,
  };
  if (opts.widthCm) data["width"] = { "@type": "Distance", name: `${opts.widthCm} cm` };
  if (opts.heightCm) data["height"] = { "@type": "Distance", name: `${opts.heightCm} cm` };
  if (opts.forSale) {
    data["offers"] = {
      "@type": "Offer",
      price: opts.price,
      priceCurrency: "USD",
      availability: opts.sold
        ? "https://schema.org/SoldOut"
        : "https://schema.org/InStock",
      url: absoluteUrl(opts.piecePath),
    };
  }
  return JSON.stringify(data);
}

export function roomJsonLd(opts: {
  name: string;
  roomPath: string;
  description: string;
  city: string;
  image?: string | null;
  sameAs: string[];
}): string {
  const person: Record<string, unknown> = {
    "@type": "Person",
    name: opts.name,
    url: absoluteUrl(opts.roomPath),
    description: opts.description,
    image: opts.image && opts.image.startsWith("https://") ? opts.image : DEFAULT_OG_IMAGE,
  };
  if (opts.city && opts.city !== "Online") {
    person["address"] = {
      "@type": "PostalAddress",
      addressLocality: opts.city,
      addressCountry: "HN",
    };
  }
  if (opts.sameAs.length > 0) {
    person["sameAs"] = opts.sameAs;
  }
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: absoluteUrl(opts.roomPath),
    mainEntity: person,
  });
}

export function eventJsonLd(opts: {
  title: string;
  description: string;
  eventPath: string;
  roomPath: string;
  artistName: string;
  startDate: string;
  endDate?: string | null;
  city: string;
  venueName?: string | null;
  address?: string | null;
  price: number;
  spots: number;
  image?: string | null;
}): string {
  const isOnline = opts.city === "Online";
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: opts.title,
    description: opts.description,
    url: absoluteUrl(opts.eventPath),
    startDate: opts.startDate,
    ...(opts.endDate ? { endDate: opts.endDate } : {}),
    eventAttendanceMode: isOnline
      ? "https://schema.org/OnlineEventAttendanceMode"
      : "https://schema.org/OfflineEventAttendanceMode",
    location: isOnline
      ? { "@type": "VirtualLocation", url: absoluteUrl(opts.eventPath) }
      : {
          "@type": "Place",
          name: opts.venueName || opts.city,
          address: {
            "@type": "PostalAddress",
            ...(opts.address ? { streetAddress: opts.address } : {}),
            addressLocality: opts.city,
            addressCountry: "HN",
          },
        },
    image: opts.image && opts.image.startsWith("https://") ? opts.image : DEFAULT_OG_IMAGE,
    organizer: {
      "@type": "Person",
      name: opts.artistName,
      url: absoluteUrl(opts.roomPath),
    },
    offers: {
      "@type": "Offer",
      price: opts.price,
      priceCurrency: "USD",
      availability:
        opts.spots > 0 ? "https://schema.org/InStock" : "https://schema.org/SoldOut",
      url: absoluteUrl(opts.eventPath),
    },
  };
  return JSON.stringify(data);
}