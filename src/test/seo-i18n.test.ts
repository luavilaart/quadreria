import { describe, expect, it } from "vitest";
import { localePath, langFromPath } from "@/lib/locale";
import { buildSitemapXml } from "@/lib/sitemap";
import { homeHead, discoverHead, roomHead, pieceHead, eventHead } from "@/i18n/seo";
import { taxonomy } from "@/data/taxonomy";
import { sampleGallery } from "@/data/sample-gallery";
import type { Gallery } from "@/lib/gallery";

describe("localePath", () => {
  it("maps static routes between EN and ES and preserves hashes/queries", () => {
    expect(localePath("/", "es")).toBe("/es");
    expect(localePath("/es", "en")).toBe("/");
    expect(localePath("/discover?tab=artists", "es")).toBe("/es/descubrir?tab=artists");
    expect(localePath("/es/descubrir", "en")).toBe("/discover");
    expect(localePath("/events", "es")).toBe("/es/eventos");
    expect(localePath("/about", "es")).toBe("/es/nosotros");
    expect(localePath("/how-it-works#fees", "es")).toBe("/es/como-funciona#fees");
    expect(localePath("/join?role=artist", "es")).toBe("/es/unirse?role=artist");
    expect(localePath("/example-room", "es")).toBe("/es/sala-ejemplo");
    expect(localePath("/terms", "es")).toBe("/es/terminos");
    expect(localePath("/privacy", "es")).toBe("/es/privacidad");
    expect(localePath("/refunds", "es")).toBe("/es/reembolsos");
  });

  it("maps dynamic room, piece, event, verify and medium routes", () => {
    expect(localePath("/a/mara", "es")).toBe("/es/a/mara");
    expect(localePath("/es/a/mara/p/p1#contact", "en")).toBe("/a/mara/p/p1#contact");
    expect(localePath("/a/mara/e/e1", "es")).toBe("/es/a/mara/e/e1");
    expect(localePath("/verify/ABC-123", "es")).toBe("/es/verificar/ABC-123");
    expect(localePath("/es/verificar/ABC-123", "en")).toBe("/verify/ABC-123");
    expect(localePath("/mediums/painting", "es", taxonomy)).toBe("/es/medios/pintura");
    expect(localePath("/es/medios/pintura", "en", taxonomy)).toBe("/mediums/painting");
  });

  it("leaves non-localized routes unchanged and detects langFromPath", () => {
    expect(localePath("/studio", "es")).toBe("/studio");
    expect(localePath("/auth", "es")).toBe("/auth");
    expect(langFromPath("/es")).toBe("es");
    expect(langFromPath("/es/a/mara")).toBe("es");
    expect(langFromPath("/a/mara")).toBe("en");
  });
});

describe("hreflang and canonical tags", () => {
  it("emits reciprocal canonical, en, es and x-default alternates", () => {
    const enHome = homeHead("en");
    const esHome = homeHead("es");
    expect(enHome.links).toContainEqual({ rel: "canonical", href: "https://quadreria.art/" });
    expect(esHome.links).toContainEqual({ rel: "canonical", href: "https://quadreria.art/es" });
    for (const head of [enHome, esHome]) {
      expect(head.links).toContainEqual({ rel: "alternate", hrefLang: "en", href: "https://quadreria.art/" });
      expect(head.links).toContainEqual({ rel: "alternate", hrefLang: "es", href: "https://quadreria.art/es" });
      expect(head.links).toContainEqual({ rel: "alternate", hrefLang: "x-default", href: "https://quadreria.art/" });
    }
    expect(enHome.meta).toContainEqual({ property: "og:locale", content: "en_US" });
    expect(esHome.meta).toContainEqual({ property: "og:locale", content: "es_HN" });
    expect(discoverHead("es").links).toContainEqual({
      rel: "canonical",
      href: "https://quadreria.art/es/descubrir",
    });
  });

  it("marks sample rooms, pieces and events noindex,follow and skips JSON-LD", () => {
    const gallery = {
      ...sampleGallery,
      taxonomy,
      artist_mediums: [],
      artist_specialties: [],
      piece_specialties: [],
      piece_styles: [],
      piece_media: [],
      roomMedia: [],
      mediaLimits: { audio_max_mb: 15, video_max_mb: 50, max_media_items_free: 5 },
      favoriteCounts: {},
    } as unknown as Gallery & { taxonomy: typeof taxonomy; artist_specialties: { artist_id: string; specialty_id: string }[] };
    const artist = sampleGallery.artists[0];
    const piece = sampleGallery.pieces[0];
    const event = sampleGallery.events[0];
    if (!artist || !piece || !event) throw new Error("Missing sample fixtures");

    const rHead = roomHead(artist, gallery, "en");
    expect(rHead.meta).toContainEqual({ name: "robots", content: "noindex,follow" });
    expect(rHead.scripts).toBeUndefined();

    const pHead = pieceHead(piece, artist, "en");
    expect(pHead.meta).toContainEqual({ name: "robots", content: "noindex,follow" });
    expect(pHead.scripts).toBeUndefined();

    const eHead = eventHead(event, artist, "es");
    expect(eHead.meta).toContainEqual({ name: "robots", content: "noindex,follow" });
    expect(eHead.scripts).toBeUndefined();
  });
});

describe("sitemap.xml", () => {
  it("generates well-formed XML with alternates and excludes sample entities", () => {
    const artist = sampleGallery.artists[0];
    const piece = sampleGallery.pieces[0];
    const event = sampleGallery.events[0];
    if (!artist || !piece || !event) throw new Error("Missing sample fixtures");
    const realArtist = { ...artist, handle: "real-artist", sample: false };
    const realPiece = {
      ...piece,
      id: "real-p1",
      artist: "real-artist",
      sample: false,
      review_status: "approved" as const,
      updated_at: "2026-11-15T00:00:00Z",
    };
    const realEvent = {
      ...event,
      id: "real-e1",
      artist: "real-artist",
      sample: false,
    };
    const gallery = {
      ...sampleGallery,
      artists: [...sampleGallery.artists, realArtist],
      pieces: [...sampleGallery.pieces, realPiece],
      events: [...sampleGallery.events, realEvent],
      taxonomy,
      artist_mediums: [],
      artist_specialties: [],
      piece_specialties: [],
      piece_styles: [],
      piece_media: [],
      roomMedia: [],
      mediaLimits: { audio_max_mb: 15, video_max_mb: 50, max_media_items_free: 5 },
      favoriteCounts: {},
    } as unknown as Gallery & { taxonomy: typeof taxonomy; artist_specialties: { artist_id: string; specialty_id: string }[] };

    const xml = buildSitemapXml(gallery, ["/", "/es", "/discover", "/es/descubrir"]);
    const doc = new DOMParser().parseFromString(xml, "application/xml");
    expect(doc.querySelector("parsererror")).toBeNull();
    for (const entry of Array.from(doc.getElementsByTagName("url"))) {
      expect(entry.getElementsByTagNameNS("http://www.w3.org/1999/xhtml", "link").length).toBe(3);
    }
    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
    expect(xml).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"');
    expect(xml).toContain("<loc>https://quadreria.art/</loc>");
    expect(xml).toContain("<loc>https://quadreria.art/es</loc>");
    expect(xml).toContain('hreflang="x-default" href="https://quadreria.art/"');
    expect(xml).toContain("<loc>https://quadreria.art/a/real-artist</loc>");
    expect(xml).toContain("<loc>https://quadreria.art/es/a/real-artist</loc>");
    expect(xml).toContain("<loc>https://quadreria.art/a/real-artist/p/real-p1</loc>");
    expect(xml).toContain("<lastmod>2026-11-15</lastmod>");
    expect(xml).toContain("<loc>https://quadreria.art/a/real-artist/e/real-e1</loc>");
    // Sample rooms/pieces/events must be excluded
    expect(xml).not.toContain("/a/mara");
    expect(xml).not.toContain("/a/tito");
  });
});