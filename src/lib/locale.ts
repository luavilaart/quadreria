import type { TaxonomyEntry } from "@/data/taxonomy";
import type { Language } from "@/i18n/taxonomy";

export const SITE_URL = "https://quadreria.art";

/** Exact static route pairs between English (unprefixed) and Spanish (/es/...). */
const STATIC_PAIRS: ReadonlyArray<readonly [string, string]> = [
  ["/", "/es"],
  ["/discover", "/es/descubrir"],
  ["/events", "/es/eventos"],
  ["/about", "/es/nosotros"],
  ["/how-it-works", "/es/como-funciona"],
  ["/join", "/es/unirse"],
  ["/example-room", "/es/sala-ejemplo"],
  ["/terms", "/es/terminos"],
  ["/privacy", "/es/privacidad"],
  ["/refunds", "/es/reembolsos"],
];

const EN_TO_ES = new Map<string, string>(STATIC_PAIRS);
const ES_TO_EN = new Map<string, string>(STATIC_PAIRS.map(([en, es]) => [es, en]));

const NON_LOCALIZED_PREFIXES = [
  "/auth",
  "/studio",
  "/admin",
  "/reset-password",
  "/invite",
  "/my-tickets",
];

export function langFromPath(pathname: string): Language {
  return pathname === "/es" || pathname.startsWith("/es/") ? "es" : "en";
}

export function isNonLocalizedPath(pathname: string): boolean {
  return NON_LOCALIZED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

function splitHash(path: string): [string, string] {
  const idx = path.indexOf("#");
  return idx === -1 ? [path, ""] : [path.slice(0, idx), path.slice(idx)];
}

function splitQuery(path: string): [string, string] {
  const idx = path.indexOf("?");
  return idx === -1 ? [path, ""] : [path.slice(0, idx), path.slice(idx)];
}

function stripTrailingSlash(path: string): string {
  return path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;
}

/**
 * Convert any app path (EN or ES) to its equivalent in `lang`.
 * Preserves query strings and #hash fragments.
 * Pass `taxonomy` to translate /mediums/:slug ↔ /es/medios/:slug_es accurately.
 */
export function localePath(
  input: string,
  lang: Language,
  taxonomy?: readonly TaxonomyEntry[],
): string {
  const [withoutHash, hash] = splitHash(input);
  const [rawPath, query] = splitQuery(withoutHash);
  const pathname = stripTrailingSlash(rawPath || "/");

  if (isNonLocalizedPath(pathname)) {
    return `${pathname}${query}${hash}`;
  }

  const suffix = `${query}${hash}`;

  if (lang === "es") {
    const staticEs = EN_TO_ES.get(pathname);
    if (staticEs) return `${staticEs}${suffix}`;
    if (ES_TO_EN.has(pathname)) return `${pathname}${suffix}`;

    if (pathname.startsWith("/es/a/")) return `${pathname}${suffix}`;
    if (pathname.startsWith("/a/")) return `/es${pathname}${suffix}`;

    if (pathname.startsWith("/es/verificar/")) return `${pathname}${suffix}`;
    if (pathname.startsWith("/verify/")) {
      return `/es/verificar/${pathname.slice("/verify/".length)}${suffix}`;
    }

    if (pathname.startsWith("/es/medios/")) return `${pathname}${suffix}`;
    if (pathname.startsWith("/mediums/")) {
      const parts = pathname.slice("/mediums/".length).split("/").filter(Boolean);
      const medSlug = parts[0];
      const specSlug = parts[1];
      if (medSlug && taxonomy) {
        const med = taxonomy.find((t) => t.kind === "medium" && t.slug === medSlug);
        if (med) {
          if (specSlug) {
            const spec = taxonomy.find(
              (t) => t.kind === "specialty" && t.parent_id === med.id && t.slug === specSlug,
            );
            if (spec) return `/es/medios/${med.slug_es}/${spec.slug_es}${suffix}`;
          }
          return `/es/medios/${med.slug_es}${suffix}`;
        }
      }
      return `/es/medios/${parts.join("/")}${suffix}`;
    }

    return `${pathname}${suffix}`;
  }

  // lang === "en"
  const staticEn = ES_TO_EN.get(pathname);
  if (staticEn) return `${staticEn}${suffix}`;
  if (EN_TO_ES.has(pathname)) return `${pathname}${suffix}`;

  if (pathname.startsWith("/es/a/")) return `${pathname.slice(3)}${suffix}`;
  if (pathname.startsWith("/a/")) return `${pathname}${suffix}`;

  if (pathname.startsWith("/es/verificar/")) {
    return `/verify/${pathname.slice("/es/verificar/".length)}${suffix}`;
  }
  if (pathname.startsWith("/verify/")) return `${pathname}${suffix}`;

  if (pathname.startsWith("/es/medios/")) {
    const parts = pathname.slice("/es/medios/".length).split("/").filter(Boolean);
    const medSlug = parts[0];
    const specSlug = parts[1];
    if (medSlug && taxonomy) {
      const med = taxonomy.find((t) => t.kind === "medium" && t.slug_es === medSlug);
      if (med) {
        if (specSlug) {
          const spec = taxonomy.find(
            (t) => t.kind === "specialty" && t.parent_id === med.id && t.slug_es === specSlug,
          );
          if (spec) return `/mediums/${med.slug}/${spec.slug}${suffix}`;
        }
        return `/mediums/${med.slug}${suffix}`;
      }
    }
    return `/mediums/${parts.join("/")}${suffix}`;
  }

  return `${pathname}${suffix}`;
}

export function absoluteUrl(path: string): string {
  const clean = path.split("?")[0]?.split("#")[0] ?? "/";
  if (clean === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${clean.startsWith("/") ? clean : `/${clean}`}`;
}