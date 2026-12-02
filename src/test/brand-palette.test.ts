import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { inviteTheme, themeColors } from "@/lib/invite";
import { dotFor } from "@/lib/brand";

const css = readFileSync("src/styles.css", "utf8");

/** WCAG 2.x contrast for two oklch colors (L, C, h). */
type Oklch = [number, number, number];
function oklchToLinear([L, C, h]: Oklch): Oklch {
  const a = C * Math.cos((h * Math.PI) / 180),
    b = C * Math.sin((h * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map((x) => Math.min(Math.max(x, 0), 1)) as Oklch;
}
const lum = (c: Oklch) => {
  const [r, g, b] = oklchToLinear(c);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (x: Oklch, y: Oklch) =>
  (Math.max(lum(x), lum(y)) + 0.05) / (Math.min(lum(x), lum(y)) + 0.05);
const token = (name: string) => {
  const m = css.match(new RegExp(`--${name}: oklch\\(([\\d.]+) ([\\d.]+) ([\\d.]+)\\)`));
  if (!m) throw new Error(`missing --${name}`);
  return m.slice(1).map(Number) as Oklch;
};

describe("Brand palette: tomato + hot pink", () => {
  it("keeps text readable (WCAG AA, 4.5:1)", () => {
    expect(contrast(token("wall"), token("pink-strong"))).toBeGreaterThanOrEqual(4.5); // cream text on pink buttons, badges, invites
    expect(contrast(token("deep-pink"), token("wall"))).toBeGreaterThanOrEqual(4.5); // pink links and labels on the wall
    expect(contrast(token("deep-pink"), token("paper"))).toBeGreaterThanOrEqual(4.5); // pink on cards
    expect(contrast(token("ink"), token("pink"))).toBeGreaterThanOrEqual(4.5); // pink button hover
    expect(contrast(token("wall"), token("deep-tomato"))).toBeGreaterThanOrEqual(4.5); // tomato button hover
    expect(contrast(token("ink"), token("pink-soft"))).toBeGreaterThanOrEqual(4.5); // menu hover and pink chips
  });

  it("keeps collector interaction text readable on the requested lighter tomato", () => {
    expect(contrast(token("ink"), [0.70, 0.17, 37])).toBeGreaterThanOrEqual(4.5);
  });

  it("keeps shapes visible (3:1 for icons and fills)", () => {
    expect(contrast(token("pink"), token("wall"))).toBeGreaterThanOrEqual(3);
  });

  it("gives each side of the marketplace its color", () => {
    expect(css).toContain("--artist: var(--pink);");
    expect(css).toContain("--collector: var(--tomato);");
  });

  it("offers pink as an invite background with cream text", () => {
    expect(inviteTheme({ background: "pink" }, "sage", "pro").background).toBe("pink");
    expect(themeColors("pink")).toEqual({ background: "var(--pink-strong)", color: "var(--wall)" });
  });

  it("never puts the logo dot on its own color", () => {
    expect(dotFor("tomato")).toBe("cream");
    expect(dotFor("pink")).not.toBe("pink");
    expect(dotFor("cream")).toBe("tomato");
  });
});
