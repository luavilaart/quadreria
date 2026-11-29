/**
 * Pure helpers for the "first piece in 60 seconds" flow and the piece page confidence block:
 * artist-paid fees and payout preview, the listing quality checklist, WhatsApp-first sharing
 * and the "See it on a wall" scale math. No browser APIs here, so they are easy to test.
 */
import type { ArtistPlan } from "./plan";

/**
 * Artist-paid platform fee at launch. Collectors pay no fee.
 * PLACEHOLDER: which plan gets 8% and which 10% is still Lu's to confirm (see Fees pricing).
 */
export const feeRates: Record<ArtistPlan, number> = { free: 0.1, pro: 0.08 };

const round2 = (n: number) => Math.round(n * 100) / 100;

/** "Price 2,000 · fee 160 · you receive 1,840 + processing". Null while the price is blank or invalid. */
export function payoutPreview(price: number | string, plan: ArtistPlan) {
  const amount = typeof price === "string" ? (price.trim() === "" ? NaN : Number(price)) : price;
  if (!Number.isFinite(amount) || amount < 0) return null;
  const rate = feeRates[plan];
  const fee = round2(amount * rate);
  return { price: round2(amount), rate, fee, receive: round2(amount - fee) };
}

/** Money with its currency, e.g. "L 2,000" or "$45". */
export function money(n: number, currency: string, locale = "en-US") {
  const symbol: Record<string, string> = { USD: "$", HNL: "L ", GTQ: "Q ", MXN: "MX$", CAD: "CA$", EUR: "€" };
  const digits = Number.isInteger(n) ? 0 : 2;
  return `${symbol[currency] ?? `${currency} `}${n.toLocaleString(locale, { minimumFractionDigits: digits, maximumFractionDigits: 2 })}`;
}

export type ChecklistInput = {
  images: string[]; title: string; price: string; size: string;
  width: string; height: string; shipsFrom: string; isDigital?: boolean;
};
export const checklistKeys = ["cover", "twoImages", "title", "price", "size", "shipping"] as const;
export type ChecklistKey = (typeof checklistKeys)[number];

/** The short quality check shown before publishing. `required` items block Publish; the rest are nudges. */
export function listingChecklist(x: ChecklistInput): { key: ChecklistKey; ok: boolean; required: boolean }[] {
  const filled = (v: string) => v.trim() !== "";
  const price = Number(x.price);
  return [
    { key: "cover", ok: x.images.length > 0, required: true },
    { key: "twoImages", ok: x.images.length >= 2, required: false },
    { key: "title", ok: filled(x.title), required: true },
    { key: "price", ok: filled(x.price) && Number.isFinite(price) && price >= 0, required: true },
    { key: "size", ok: filled(x.size) || (filled(x.width) && filled(x.height)), required: false },
    { key: "shipping", ok: !!x.isDigital || filled(x.shipsFrom), required: false },
  ];
}
export const readyToPublish = (items: ReturnType<typeof listingChecklist>) => items.every((i) => i.ok || !i.required);

/** WhatsApp first: a wa.me link that opens the chat picker with the text and link filled in. */
export function whatsappUrl(text: string, url: string) {
  return `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`.trim())}`;
}
export function facebookUrl(url: string) {
  return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
}

// Paper sizes in cm, portrait.
const paper: Record<string, [number, number]> = { A6: [10.5, 14.8], A5: [14.8, 21], A4: [21, 29.7], A3: [29.7, 42], A2: [42, 59.4], A1: [59.4, 84.1] };

/**
 * Real width and height in cm, from the typed fields or the "Size as shown" text
 * ("90 × 60 cm", "40 x 50cm", "A3"). Never guessed from the image: null when unknown,
 * so the wall preview stays hidden instead of showing a made-up size.
 */
export function pieceDimensions(p: { width_cm?: number | null; height_cm?: number | null; size?: string | null; ratio?: number }): { w: number; h: number } | null {
  if (p.width_cm && p.height_cm && p.width_cm > 0 && p.height_cm > 0) return { w: p.width_cm, h: p.height_cm };
  const s = (p.size ?? "").trim();
  const m = /^(\d+(?:[.,]\d+)?)\s*[×x]\s*(\d+(?:[.,]\d+)?)\s*(cm|in)?\b/i.exec(s);
  if (m?.[1] && m[2]) {
    const k = m[3]?.toLowerCase() === "in" ? 2.54 : 1;
    return { w: Number(m[1].replace(",", ".")) * k, h: Number(m[2].replace(",", ".")) * k };
  }
  const a = paper[s.toUpperCase()];
  if (a) return (p.ratio ?? 1) > 1 ? { w: a[1], h: a[0] } : { w: a[0], h: a[1] };
  return null;
}

/**
 * Layout for the "See it on a wall" drawing, in cm. A 200 cm sofa (85 cm tall) or a 165 cm person
 * stands on the floor; the piece hangs centered with its middle at eye level (145 cm), or 20 cm
 * above the sofa back when that would overlap. The view widens for very large work.
 */
export function wallScene(d: { w: number; h: number }, companion: "sofa" | "person") {
  const floor = 0;
  const sofa = { w: 200, h: 85 };
  const person = { w: 45, h: 165 };
  let bottom = 145 - d.h / 2;
  if (companion === "sofa") bottom = Math.max(bottom, sofa.h + 20);
  bottom = Math.max(bottom, 10);
  const top = bottom + d.h;
  const viewW = Math.max(320, d.w + 80, companion === "person" ? d.w + person.w + 120 : 0);
  const viewH = Math.max(260, top + 30);
  const pieceX = companion === "person" ? (viewW - d.w - person.w - 40) / 2 : (viewW - d.w) / 2;
  return {
    viewW, viewH, floor,
    piece: { x: pieceX, y: viewH - top, w: d.w, h: d.h },
    sofa: { x: (viewW - sofa.w) / 2, y: viewH - sofa.h, w: sofa.w, h: sofa.h },
    person: { x: pieceX + d.w + 40, y: viewH - person.h, w: person.w, h: person.h },
  };
}
