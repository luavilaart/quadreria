import type { Language } from "@/i18n/taxonomy";
import { copyFor, formatters } from "@/i18n";
import { faqJsonLd, pagesCopy } from "@/i18n/pages";
import { howCopy } from "@/i18n/how";
import { legalCopy, type LegalDocKey } from "@/i18n/legal";
import {
  taxonomy,
  activeEntries,
  artistSpecialtyLabel,
  isForSale,
  label,
  specialtyPageTitle,
  type TaxonomyEntry,
} from "@/data/taxonomy";
import type { Artist, Event, Gallery, Piece } from "@/lib/gallery";
import { asRoomLinks } from "@/lib/links";
import { publicHead } from "@/lib/head";
import {
  breadcrumbJsonLd,
  eventJsonLd,
  organizationJsonLd,
  pieceJsonLd,
  roomJsonLd,
  websiteJsonLd,
} from "@/lib/jsonld";
import { eventDateTime } from "@/lib/event-dates";
import { localePath } from "@/lib/locale";

function truncate(text: string, max = 160): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[.,;:\s]+$/, "")}.`;
}

function firstSentence(text: string): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) return "";
  const m = /^[^.!?]+[.!?]/.exec(clean);
  return m ? m[0].trim() : clean;
}

export function homeHead(lang: Language) {
  const title =
    lang === "es"
      ? "quadreria · Comprá arte y contratá artistas en Honduras"
      : "quadreria · Buy art and hire artists in Honduras";
  const description =
    lang === "es"
      ? "Comprá arte original y láminas de artistas hondureños, contratalos para encargos y conseguí entradas a sus clases e inauguraciones. Unirse es gratis."
      : "Buy original art and prints from Honduran artists, hire them for commissions, and get tickets to their classes and openings. Free to join.";
  return publicHead({
    title,
    description,
    path: lang === "es" ? "/es" : "/",
    altPath: lang === "es" ? "/" : "/es",
    lang,
    jsonLd: [
      organizationJsonLd(),
      websiteJsonLd(lang),
      faqJsonLd(pagesCopy[lang].home.faq),
    ],
  });
}

export function discoverHead(lang: Language) {
  const title =
    lang === "es"
      ? "Descubrí arte, artistas y eventos en Honduras · quadreria"
      : "Discover art, artists & events in Honduras · quadreria";
  const description =
    lang === "es"
      ? "Explorá diez medios artísticos, especialidades, servicios y eventos de artistas en Tegucigalpa, San Pedro Sula y toda Honduras en quadreria."
      : "Explore ten art mediums, artist specialties, commissions and events from Honduran artists in Tegucigalpa, San Pedro Sula and beyond on quadreria.";
  return publicHead({
    title,
    description,
    path: lang === "es" ? "/es/descubrir" : "/discover",
    altPath: lang === "es" ? "/discover" : "/es/descubrir",
    lang,
  });
}

export function eventsHead(lang: Language) {
  const title =
    lang === "es"
      ? "Clases, inauguraciones y mercados de arte · quadreria"
      : "Art classes, openings & markets in Honduras · quadreria";
  const description =
    lang === "es"
      ? "Encontrá clases de arte, talleres, inauguraciones, mercados y sesiones en línea organizados por artistas en Honduras. Reservá tu cupo en quadreria."
      : "Find art classes, workshops, gallery openings, markets and online sessions hosted by Honduran artists. Reserve your spot directly on quadreria.";
  return publicHead({
    title,
    description,
    path: lang === "es" ? "/es/eventos" : "/events",
    altPath: lang === "es" ? "/events" : "/es/eventos",
    lang,
  });
}

export function aboutHead(lang: Language) {
  const title =
    lang === "es"
      ? "Sobre quadreria · Una galería en línea de Honduras"
      : "About quadreria · An online gallery from Honduras";
  const description = copyFor(lang).about.metaDescription;
  return publicHead({
    title,
    description,
    path: lang === "es" ? "/es/nosotros" : "/about",
    altPath: lang === "es" ? "/about" : "/es/nosotros",
    lang,
    jsonLd: [faqJsonLd(pagesCopy[lang].about.faq)],
  });
}

export function howItWorksHead(lang: Language) {
  const h = howCopy[lang];
  return publicHead({
    title: `${h.metaTitle} · quadreria`,
    description: h.metaDescription,
    path: lang === "es" ? "/es/como-funciona" : "/how-it-works",
    altPath: lang === "es" ? "/how-it-works" : "/es/como-funciona",
    lang,
    jsonLd: [faqJsonLd(h.faq)],
  });
}

export function joinHead(lang: Language) {
  const title =
    lang === "es"
      ? "Unite a quadreria · Abrí tu sala gratis"
      : "Join quadreria · Open your room for free";
  const description =
    lang === "es"
      ? "Un cuestionario rápido para abrir tu sala de artista o tu perfil de coleccionista en quadreria. Gratis para empezar."
      : "A quick, friendly quiz to set up your Artist room or Collector profile on quadreria. Free to join.";
  return publicHead({
    title,
    description,
    path: lang === "es" ? "/es/unirse" : "/join",
    altPath: lang === "es" ? "/join" : "/es/unirse",
    lang,
  });
}

export function exampleRoomHead(lang: Language) {
  const t = copyFor(lang);
  return publicHead({
    title: `${t.preview.exampleKicker} · quadreria`,
    description: t.preview.exampleMeta,
    path: lang === "es" ? "/es/sala-ejemplo" : "/example-room",
    altPath: lang === "es" ? "/example-room" : "/es/sala-ejemplo",
    lang,
  });
}

export function legalHead(docKey: LegalDocKey, lang: Language) {
  const doc = legalCopy[lang][docKey];
  const enPath = docKey === "terms" ? "/terms" : docKey === "privacy" ? "/privacy" : "/refunds";
  const esPath =
    docKey === "terms" ? "/es/terminos" : docKey === "privacy" ? "/es/privacidad" : "/es/reembolsos";
  return publicHead({
    title: `${doc.metaTitle} · quadreria`,
    description: doc.metaDescription,
    path: lang === "es" ? esPath : enPath,
    altPath: lang === "es" ? enPath : esPath,
    lang,
  });
}

export function mediumHead(medium: TaxonomyEntry, lang: Language) {
  const name = label(medium, lang);
  const title =
    lang === "es"
      ? `${name} de artistas hondureños · quadreria`
      : `${name} by Honduran artists · quadreria`;
  const intro = (lang === "es" ? medium.intro_es : medium.intro_en).trim();
  const description =
    intro ||
    (lang === "es"
      ? `Explorá ${name.toLowerCase()} de artistas en Honduras en quadreria.`
      : `Explore ${name.toLowerCase()} by Honduran artists on quadreria.`);
  const enPath = `/mediums/${medium.slug}`;
  const esPath = `/es/medios/${medium.slug_es}`;
  const path = lang === "es" ? esPath : enPath;
  const altPath = lang === "es" ? enPath : esPath;
  return publicHead({
    title,
    description,
    path,
    altPath,
    lang,
    jsonLd: [
      breadcrumbJsonLd([
        { name: lang === "es" ? "Inicio" : "Home", path: localePath("/", lang) },
        { name: lang === "es" ? "Descubrir" : "Discover", path: localePath("/discover", lang) },
        { name, path },
      ]),
    ],
  });
}

export function specialtyHead(
  medium: TaxonomyEntry,
  specialty: TaxonomyEntry,
  lang: Language,
) {
  const medName = label(medium, lang);
  const specTitle = specialtyPageTitle(specialty, lang);
  const title =
    lang === "es"
      ? `${specTitle} de artistas hondureños · quadreria`
      : `${specTitle} by Honduran artists · quadreria`;
  const intro = (lang === "es" ? specialty.intro_es : specialty.intro_en).trim();
  const description =
    intro ||
    (lang === "es"
      ? `Explorá ${specTitle.toLowerCase()} de artistas en Honduras en quadreria.`
      : `Explore ${specTitle.toLowerCase()} by Honduran artists on quadreria.`);
  const enPath = `/mediums/${medium.slug}/${specialty.slug}`;
  const esPath = `/es/medios/${medium.slug_es}/${specialty.slug_es}`;
  const path = lang === "es" ? esPath : enPath;
  const altPath = lang === "es" ? enPath : esPath;
  return publicHead({
    title,
    description,
    path,
    altPath,
    lang,
    jsonLd: [
      breadcrumbJsonLd([
        { name: lang === "es" ? "Inicio" : "Home", path: localePath("/", lang) },
        { name: medName, path: lang === "es" ? `/es/medios/${medium.slug_es}` : `/mediums/${medium.slug}` },
        { name: specTitle, path },
      ]),
    ],
  });
}

export function roomHead(artist: Artist, gallery: Gallery & { taxonomy: TaxonomyEntry[]; artist_specialties: { artist_id: string; specialty_id: string }[] }, lang: Language) {
  const enPath = `/a/${artist.handle}`;
  const esPath = `/es/a/${artist.handle}`;
  const path = lang === "es" ? esPath : enPath;
  const altPath = lang === "es" ? enPath : esPath;
  const title =
    lang === "es"
      ? `La sala de ${artist.name} · quadreria`
      : `${artist.name}'s room · quadreria`;

  const baseDesc =
    artist.tagline.trim() || pagesCopy[lang].room.description(artist.name);
  const specs = activeEntries(gallery.taxonomy, "specialty")
    .filter((t) =>
      gallery.artist_specialties.some(
        (s) => s.artist_id === artist.id && s.specialty_id === t.id,
      ),
    )
    .slice(0, 2)
    .map((t) => artistSpecialtyLabel(t, lang));
  const f = formatters(lang);
  const city = artist.city ? f.city(artist.city) : "";
  let description = baseDesc;
  if (description.length < 80 && (specs.length > 0 || city)) {
    const extra =
      specs.length > 0 && city
        ? lang === "es"
          ? `${specs.join(", ")} en ${city}`
          : `${specs.join(", ")} in ${city}`
        : specs.join(", ") || city;
    description = truncate(`${description} · ${extra}`, 160);
  }

  const sameAs = asRoomLinks(artist.links)
    .map((l) => l.url)
    .filter((u) => /^https?:\/\//.test(u));

  return publicHead({
    title,
    description,
    ogTitle: lang === "es" ? `${artist.name} en quadreria` : `${artist.name} on quadreria`,
    ogType: "profile",
    path,
    altPath,
    lang,
    image: artist.photo,
    ...(artist.sample ? { robots: "noindex,follow" } : {}),
    jsonLd: artist.sample
      ? []
      : [
          roomJsonLd({
            name: artist.name,
            roomPath: path,
            description,
            city: artist.city,
            image: artist.photo,
            sameAs,
          }),
        ],
  });
}

export function pieceHead(piece: Piece, artist: Artist, lang: Language) {
  const enPath = `/a/${artist.handle}/p/${piece.id}`;
  const esPath = `/es/a/${artist.handle}/p/${piece.id}`;
  const path = lang === "es" ? esPath : enPath;
  const altPath = lang === "es" ? enPath : esPath;
  const roomPath = lang === "es" ? `/es/a/${artist.handle}` : `/a/${artist.handle}`;
  const f = formatters(lang);
  const forSale = isForSale(piece);
  const title =
    lang === "es"
      ? `${piece.title} de ${artist.name} · quadreria`
      : `${piece.title} by ${artist.name} · quadreria`;

  const mediumEntry = taxonomy.find(t => t.id === piece.medium_id);
  const med = mediumEntry ? label(mediumEntry, lang) : f.medium(piece.medium);
  const details = [med, piece.size].filter(Boolean).join(", ");
  const pricePart = forSale ? ` ${f.price(piece.price)}.` : "";
  const rawDesc =
    "description" in piece && typeof (piece as { description?: unknown }).description === "string"
      ? firstSentence((piece as { description: string }).description)
      : "";
  const lead =
    lang === "es"
      ? `${piece.title} de ${artist.name}. ${details ? `${details}.` : ""}${pricePart}`
      : `${piece.title} by ${artist.name}. ${details ? `${details}.` : ""}${pricePart}`;
  const description = truncate(rawDesc ? `${lead} ${rawDesc}` : lead, 160);

  const dims = piece as Piece & Partial<{ width_cm: number | null; height_cm: number | null }>;
  const isSample = Boolean(piece.sample || artist.sample);

  return publicHead({
    title,
    description,
    ogTitle: `${piece.title} · ${artist.name}`,
    ogDescription: description,
    ogType: "product",
    path,
    altPath,
    lang,
    image: piece.images[0] ?? null,
    ...(isSample ? { robots: "noindex,follow" } : {}),
    jsonLd: isSample
      ? []
      : [
          pieceJsonLd({
            title: piece.title,
            artistName: artist.name,
            roomPath,
            piecePath: path,
            artform: med,
            image: piece.images[0] ?? null,
            widthCm: dims.width_cm ?? null,
            heightCm: dims.height_cm ?? null,
            price: piece.price,
            forSale,
            sold: piece.status === "sold",
          }),
          breadcrumbJsonLd([
            { name: lang === "es" ? "Inicio" : "Home", path: localePath("/", lang) },
            { name: artist.name, path: roomPath },
            { name: piece.title, path },
          ]),
        ],
  });
}

export function eventHead(event: Event & { venue_name?: string | null; start_time?: string; end_time?: string; end_date?: string | null; timezone?: string }, artist: Artist, lang: Language) {
  const enPath = `/a/${artist.handle}/e/${event.id}`;
  const esPath = `/es/a/${artist.handle}/e/${event.id}`;
  const path = lang === "es" ? esPath : enPath;
  const altPath = lang === "es" ? enPath : esPath;
  const roomPath = lang === "es" ? `/es/a/${artist.handle}` : `/a/${artist.handle}`;
  const title = `${event.title} · quadreria`;
  const description = truncate(event.blurb, 160);
  const isSample = Boolean(event.sample || artist.sample);

  return publicHead({
    title,
    description,
    ogTitle:
      lang === "es"
        ? `${event.title} con ${artist.name}`
        : `${event.title} with ${artist.name}`,
    ogDescription: description,
    ogType: "website",
    path,
    altPath,
    lang,
    image: event.cover_image,
    ...(isSample ? { robots: "noindex,follow" } : {}),
    jsonLd: isSample
      ? []
      : [
          eventJsonLd({
            title: event.title,
            description,
            eventPath: path,
            roomPath,
            artistName: artist.name,
            startDate: eventDateTime(event.date, event.start_time, event.timezone),
            endDate: event.end_time ? eventDateTime(event.end_date || event.date, event.end_time, event.timezone) : null,
            city: event.city,
            venueName: event.venue_name ?? null,
            address: event.address ?? null,
            price: event.price,
            spots: event.spots,
            image: event.cover_image,
          }),
          breadcrumbJsonLd([
            { name: lang === "es" ? "Inicio" : "Home", path: localePath("/", lang) },
            { name: lang === "es" ? "Eventos" : "Events", path: localePath("/events", lang) },
            { name: event.title, path },
          ]),
        ],
  });
}
export const publicPageCopy = { en: { discover: "Discover art and artists in Honduras", onThisPage: "On this page" }, es: { discover: "Descubrí arte y artistas en Honduras", onThisPage: "En esta página" } };
