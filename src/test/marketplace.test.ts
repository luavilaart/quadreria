import { describe, expect, it } from "vitest";
import { feeRates, listingChecklist, money, payoutPreview, pieceDimensions, readyToPublish, wallScene, whatsappUrl } from "@/lib/marketplace";
import { marketplaceCopy } from "@/i18n/marketplace";

type Tree = Record<string, unknown>;
const shape = (v: unknown): unknown =>
  typeof v === "function" ? "fn" : Array.isArray(v) ? v.length : v && typeof v === "object"
    ? Object.fromEntries(Object.entries(v as Tree).sort(([a], [b]) => a.localeCompare(b)).map(([k, x]) => [k, shape(x)])) : typeof v;
const strings = (v: unknown): string[] =>
  typeof v === "string" ? [v] : typeof v === "function" ? [String((v as (...a: unknown[]) => unknown)("X", 1, "Y"))]
    : Array.isArray(v) ? v.flatMap(strings) : v && typeof v === "object" ? Object.values(v as Tree).flatMap(strings) : [];

describe("payout preview", () => {
  it("shows the artist-paid fee and what the artist receives", () => {
    expect(payoutPreview("2000", "pro")).toEqual({ price: 2000, rate: 0.08, fee: 160, receive: 1840 });
    expect(payoutPreview(45, "free")).toEqual({ price: 45, rate: 0.1, fee: 4.5, receive: 40.5 });
  });
  it("stays hidden for a blank or invalid price", () => {
    expect(payoutPreview("", "free")).toBeNull();
    expect(payoutPreview("-1", "free")).toBeNull();
    expect(payoutPreview("abc", "pro")).toBeNull();
  });
  it("charges the Free plan 10% per sale", () => {
    expect(feeRates.free).toBe(0.1);
    expect(payoutPreview(100, "free")?.fee).toBe(10);
  });
  it("charges the Pro plan 8% per sale", () => {
    expect(feeRates.pro).toBe(0.08);
    expect(payoutPreview(100, "pro")?.fee).toBe(8);
  });
  it("formats money with its currency", () => {
    expect(money(2000, "HNL")).toBe("L 2,000");
    expect(money(40.5, "USD")).toBe("$40.50");
  });
});

describe("quality checklist", () => {
  const base = { images: ["a.jpg"], title: "Mango study", price: "45", size: "", width: "", height: "", shipsFrom: "" };
  it("needs a cover, title and price to publish; size, 2 photos and shipping are nudges", () => {
    const items = listingChecklist(base);
    expect(readyToPublish(items)).toBe(true);
    expect(items.filter((i) => !i.ok).map((i) => i.key)).toEqual(["twoImages", "size", "shipping"]);
    expect(readyToPublish(listingChecklist({ ...base, images: [] }))).toBe(false);
    expect(readyToPublish(listingChecklist({ ...base, price: "" }))).toBe(false);
  });
  it("accepts width and height as the size, and skips shipping for digital pieces", () => {
    const items = listingChecklist({ ...base, width: "30", height: "40", isDigital: true });
    expect(items.find((i) => i.key === "size")?.ok).toBe(true);
    expect(items.find((i) => i.key === "shipping")?.ok).toBe(true);
  });
});

describe("see it on a wall", () => {
  it("reads true size from fields or the size text, never from the photo", () => {
    expect(pieceDimensions({ width_cm: 60, height_cm: 75, size: "A4" })).toEqual({ w: 60, h: 75 });
    expect(pieceDimensions({ size: "90 × 60 cm" })).toEqual({ w: 90, h: 60 });
    expect(pieceDimensions({ size: "40 x 50cm" })).toEqual({ w: 40, h: 50 });
    expect(pieceDimensions({ size: "10 x 8 in" })).toEqual({ w: 25.4, h: 20.32 });
    expect(pieceDimensions({ size: "A3", ratio: 2 / 3 })).toEqual({ w: 29.7, h: 42 });
    expect(pieceDimensions({ size: "9 cm tall", ratio: 1 })).toBeNull();
    expect(pieceDimensions({ size: "", ratio: 1 })).toBeNull();
  });
  it("hangs the piece above the sofa and fits big work in view", () => {
    const s = wallScene({ w: 90, h: 60 }, "sofa");
    expect(s.viewH - (s.piece.y + s.piece.h)).toBeGreaterThanOrEqual(105);
    const big = wallScene({ w: 400, h: 200 }, "sofa");
    expect(big.viewW).toBeGreaterThanOrEqual(400);
    expect(big.piece.y).toBeGreaterThanOrEqual(0);
    const person = wallScene({ w: 90, h: 60 }, "person");
    expect(person.person.x).toBeGreaterThanOrEqual(person.piece.x + 90);
  });
});

describe("sharing", () => {
  it("builds a WhatsApp link with the text and the piece link", () => {
    expect(whatsappUrl("Mango study by Mara", "https://quadreria.com/a/mara/p/p3")).toBe(
      "https://wa.me/?text=Mango%20study%20by%20Mara%20https%3A%2F%2Fquadreria.com%2Fa%2Fmara%2Fp%2Fp3",
    );
  });
});

describe("marketplace copy", () => {
  it("Spanish matches English key for key", () => {
    expect(shape(marketplaceCopy.es)).toEqual(shape(marketplaceCopy.en));
  });
  it("Spanish uses vos, not tú", () => {
    const tu = /(?<!\p{L})(tú|tienes|puedes|quieres|eres|Elige|Agrega|Escribe|Empieza|Abre|Mira|Busca|Toca|Usa|Pasa|Completa|Deja)(?!\p{L})/u;
    expect(strings(marketplaceCopy.es).filter((s) => tu.test(s))).toEqual([]);
  });
  it("never says gig, buyer, seller or listing", () => {
    expect([...strings(marketplaceCopy.en), ...strings(marketplaceCopy.es)].filter((s) => /\b(gig|buyer|seller|vendor|listing)s?\b/i.test(s))).toEqual([]);
  });
});
