import { describe, expect, it } from "vitest";
import { howCopy } from "@/i18n/how";
import { liveSocials, siteSocials } from "@/lib/site-socials";

const strings = (v: unknown): string[] =>
  typeof v === "string"
    ? [v]
    : Array.isArray(v)
      ? v.flatMap(strings)
      : v && typeof v === "object"
        ? Object.values(v).flatMap(strings)
        : [];

describe("How it works copy", () => {
  it("has the same steps in both languages, with the same coming-soon flags", () => {
    for (const side of ["artists", "collectors"] as const) {
      const en = howCopy.en[side].steps,
        es = howCopy.es[side].steps;
      expect(es.length).toBe(en.length);
      expect(es.map((s) => Boolean(s.soon))).toEqual(en.map((s) => Boolean(s.soon)));
    }
    expect(howCopy.es.faq.length).toBe(howCopy.en.faq.length);
    expect(howCopy.es.protection.points.length).toBe(howCopy.en.protection.points.length);
  });

  it("never says gig and never states a fee percentage", () => {
    const all = [...strings(howCopy.en), ...strings(howCopy.es)];
    expect(all.filter((s) => /\bgigs?\b/i.test(s))).toEqual([]);
    expect(all.filter((s) => /\d+\s?%/.test(s))).toEqual([]);
  });

  it("flags checkout and payouts as coming soon", () => {
    const soon = howCopy.en.artists.steps.at(-1)?.soon ?? "";
    expect(soon).toMatch(/checkout/i);
    expect(soon).toMatch(/payouts/i);
  });
});

describe("Footer social links", () => {
  it("uses the exact official URLs in order and leaves Facebook and WhatsApp unset", () => {
    expect(siteSocials.map((s) => s.id)).toEqual(["instagram", "tiktok", "linkedin", "facebook", "whatsapp"]);
    expect(liveSocials().map((s) => [s.id, s.url])).toEqual([
      ["instagram", "https://www.instagram.com/quadreria.art/"],
      ["tiktok", "https://www.tiktok.com/@quadreria.art"],
      ["linkedin", "https://www.linkedin.com/company/quadreria-art/"],
    ]);
    expect(siteSocials.filter((s) => s.id === "facebook" || s.id === "whatsapp").map((s) => s.url)).toEqual([null, null]);
  });

  it("shows only accounts with an https link", () => {
    expect(liveSocials(siteSocials.map((s) => ({ ...s, url: null })))).toEqual([]);
    const list = liveSocials([
      { id: "instagram", label: "Instagram", url: "https://instagram.com/x" },
      { id: "tiktok", label: "TikTok", url: "javascript:alert(1)" },
      { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/company/quadreria" },
    ]);
    expect(list.map((s) => s.id)).toEqual(["instagram", "linkedin"]);
  });
});
