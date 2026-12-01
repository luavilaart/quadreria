import { describe, expect, it, vi } from "vitest";
import { newsletterEmailSchema, newsletterSubmissionSchema, saveNewsletterSignup } from "@/lib/newsletter";

describe("footer newsletter rules", () => {
  it("trims and lowercases email, preserving language and footer source", async () => {
    const insert = vi.fn().mockResolvedValue({ error: null });
    expect(await saveNewsletterSignup({ email: "  Room@Example.COM  ", language: "es", website: "" }, insert)).toEqual({ ok: true });
    expect(insert).toHaveBeenCalledWith({ email: "room@example.com", language: "es", source: "footer" });
  });
  it("rejects malformed and overlength addresses without storing them", async () => {
    const insert = vi.fn();
    for (const email of ["not-an-email", "a@", `${"a".repeat(250)}@example.com`]) {
      expect(await saveNewsletterSignup({ email, language: "en", website: "" }, insert)).toEqual({ ok: false, error: "invalidEmail" });
    }
    expect(insert).not.toHaveBeenCalled();
    expect(newsletterEmailSchema.safeParse(`${"a".repeat(64)}@${"b".repeat(63)}.${"c".repeat(63)}.${"d".repeat(60)}`).success).toBe(true);
  });
  it("treats a duplicate subscription exactly like a new subscription", async () => {
    const input = { email: "room@example.com", language: "en" as const, website: "" };
    expect(await saveNewsletterSignup(input, async () => ({ error: { code: "23505" } }))).toEqual(
      await saveNewsletterSignup(input, async () => ({ error: null })),
    );
  });
  it("silently ignores populated honeypots even with an invalid email", async () => {
    const insert = vi.fn();
    expect(await saveNewsletterSignup({ email: "invalid", language: "en", website: "bot" }, insert)).toEqual({ ok: true });
    expect(insert).not.toHaveBeenCalled();
  });
  it("returns a safe failure when storage fails", async () => {
    expect(await saveNewsletterSignup({ email: "room@example.com", language: "en", website: "" }, async () => ({ error: { code: "42501" } }))).toEqual({ ok: false, error: "unavailable" });
  });
  it("accepts only English or Spanish subscriptions", () => {
    expect(newsletterSubmissionSchema.safeParse({ email: "room@example.com", language: "fr" }).success).toBe(false);
  });
});