import { describe, expect, it } from "vitest";
import { legalCopy, legalPaths } from "@/i18n/legal";
import { pageHead } from "@/lib/head";
import { routeTree } from "@/routeTree.gen";

describe("legal routes and copy", () => {
  it("exposes EN and ES legal paths and routes", () => {
    expect(legalPaths.en).toEqual({ terms: "/terms", privacy: "/privacy", refunds: "/refunds" });
    expect(legalPaths.es).toEqual({ terms: "/es/terminos", privacy: "/es/privacidad", refunds: "/es/reembolsos" });
    const paths = Object.values(routeTree.children ?? {}).map((r) => (r as { options?: { path?: string } }).options?.path);
    for (const path of ["/terms", "/privacy", "/refunds", "/es/terminos", "/es/privacidad", "/es/reembolsos"]) {
      expect(paths).toContain(path);
    }
  });

  it("uses middle-dot title separator and contains no em dashes in legal copy", () => {
    const head = pageHead(legalCopy.en.terms.metaTitle, legalCopy.en.terms.metaDescription);
    expect(head.meta[0]).toEqual({ title: "Terms of Service · quadreria" });

    const serialized = JSON.stringify(legalCopy);
    expect(serialized).not.toContain("—");
    expect(serialized).toContain("info@quadreria.art");
  });
});