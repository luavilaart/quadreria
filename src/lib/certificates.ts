import { certificateCopy } from "@/i18n/certificates";
import type { Lang } from "@/i18n";

export const ELIGIBLE_CERTIFICATE_FORMATS = [
  "format:original",
  "format:limited-edition",
  "format:print",
  "format:poster",
  "format:book-zine",
  "format:recording",
  "format:functional-object",
] as const;

export const CERTIFICATE_TEMPLATES = ["classic", "minimal", "room", "bilingual"] as const;
export type CertificateTemplate = (typeof CERTIFICATE_TEMPLATES)[number];

export const CERTIFICATE_LANGUAGES = ["en", "es", "both"] as const;
export type CertificateLanguage = (typeof CERTIFICATE_LANGUAGES)[number];

export type PaperSize = "a4" | "letter";
export type CertificateStatus = "valid" | "revoked" | "replaced";

export type CertificateFields = {
  artist_name: string;
  stamp_url?: string;
  title: string;
  year?: number | null;
  medium: string;
  specialty?: string;
  materials?: string;
  dimensions: string;
  format: string;
  piece_image?: string;
  sale_date?: string;
  notes?: string;
  statement_en: string;
  statement_es: string;
  place: string;
  issue_date?: string;
};

export type CertificateRecord = {
  id: string;
  certificate_code: string;
  artist_id: string;
  piece_id: string;
  template: CertificateTemplate;
  language: CertificateLanguage;
  edition_number: number | null;
  edition_size: number | null;
  collector_name: string | null;
  fields: CertificateFields;
  signature_url: string | null;
  status: CertificateStatus;
  replaced_by: string | null;
  issued_at: string;
  revoked_at: string | null;
  sample?: boolean;
};

export type PublicCertificate = {
  certificate_code: string;
  status: CertificateStatus;
  issued_at: string;
  revoked_at: string | null;
  replaced_by_code: string | null;
  artist_name: string;
  artist_handle: string | null;
  room_color: string;
  piece_id: string;
  piece_title: string;
  piece_year: number | null;
  medium: string;
  specialty: string;
  materials: string;
  dimensions: string;
  format: string;
  edition_number: number | null;
  edition_size: number | null;
  piece_image: string | null;
  place: string;
  sample: boolean;
};

export function isCertificateEligible(formatId: string | null | undefined): boolean {
  if (!formatId) return false;
  return (ELIGIBLE_CERTIFICATE_FORMATS as readonly string[]).includes(formatId);
}

export function generateCertificateCode(year = new Date().getFullYear(), seq?: number): string {
  const n = seq ?? Math.floor(100000 + Math.random() * 900000);
  return `QDR-${year}-${String(n).padStart(6, "0")}`;
}

export function findEditionConflict(
  certs: readonly Pick<CertificateRecord, "id" | "piece_id" | "edition_number" | "status" | "certificate_code">[],
  pieceId: string,
  editionNumber: number | null,
  excludeId?: string,
) {
  if (editionNumber === null || editionNumber <= 0) return null;
  return (
    certs.find(
      (c) =>
        c.piece_id === pieceId &&
        c.status === "valid" &&
        c.edition_number === editionNumber &&
        c.id !== excludeId,
    ) ?? null
  );
}

export function formatEditionText(
  formatId: string,
  editionNumber: number | null,
  editionSize: number | null,
  lang: Lang,
): string {
  const d = certificateCopy[lang].doc;
  if (formatId === "format:original" && (editionNumber === null || editionNumber === 1) && (editionSize === null || editionSize === 1)) {
    return lang === "es" ? d.originalOneOfOneEs : d.originalOneOfOneEn;
  }
  if (editionNumber !== null && editionSize !== null) {
    return lang === "es" ? d.editionOfEs(editionNumber, editionSize) : d.editionOfEn(editionNumber, editionSize);
  }
  if (editionNumber !== null) {
    return lang === "es" ? d.editionSingleEs(editionNumber) : d.editionSingleEn(editionNumber);
  }
  return lang === "es" ? d.originalOneOfOneEs : d.originalOneOfOneEn;
}

export function verifyUrlFor(code: string, lang: Lang = "en", origin = "https://quadreria.art"): string {
  const clean = encodeURIComponent(code.trim());
  return lang === "es" ? `${origin}/es/verificar/${clean}` : `${origin}/verify/${clean}`;
}

/** Strips all private fields (collector_name, signature_url, notes) for public verification. */
export function toPublicCertificate(
  cert: CertificateRecord,
  meta: { artist_handle: string | null; room_color: string; replaced_by_code?: string | null },
): PublicCertificate {
  return {
    certificate_code: cert.certificate_code,
    status: cert.status,
    issued_at: cert.issued_at,
    revoked_at: cert.revoked_at,
    replaced_by_code: meta.replaced_by_code ?? null,
    artist_name: cert.fields.artist_name,
    artist_handle: meta.artist_handle,
    room_color: meta.room_color,
    piece_id: cert.piece_id,
    piece_title: cert.fields.title,
    piece_year: cert.fields.year ?? null,
    medium: cert.fields.medium,
    specialty: cert.fields.specialty ?? "",
    materials: cert.fields.materials ?? "",
    dimensions: cert.fields.dimensions,
    format: cert.fields.format,
    edition_number: cert.edition_number,
    edition_size: cert.edition_size,
    piece_image: cert.fields.piece_image ?? null,
    place: cert.fields.place,
    sample: Boolean(cert.sample),
  };
}

/** Pure state transition helpers for revoke & reissue flows. */
export function applyRevoke(cert: CertificateRecord, nowIso = new Date().toISOString()): CertificateRecord {
  return { ...cert, status: "revoked", revoked_at: cert.revoked_at ?? nowIso };
}

export function applyReissue(
  oldCert: CertificateRecord,
  newCert: CertificateRecord,
  nowIso = new Date().toISOString(),
): { oldCert: CertificateRecord; newCert: CertificateRecord } {
  return {
    oldCert: {
      ...oldCert,
      status: "replaced",
      replaced_by: newCert.id,
      revoked_at: oldCert.revoked_at ?? nowIso,
    },
    newCert: { ...newCert, status: "valid" },
  };
}

/** Stubbed post-sale hook: pre-fills collector name & sale date when a piece sells through quadreria. */
export function buildSaleCertificateDraft(
  piece: { id: string; title: string; format_id: string },
  collectorName: string,
  saleDate = new Date().toISOString().slice(0, 10),
) {
  return {
    pieceId: piece.id,
    eligible: isCertificateEligible(piece.format_id),
    collectorName: collectorName.trim(),
    saleDate,
  };
}

export function parseCertificateFields(raw: unknown): CertificateFields {
  const o = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  return {
    artist_name: typeof o["artist_name"] === "string" ? o["artist_name"] : "",
    ...(typeof o["stamp_url"] === "string" && o["stamp_url"] ? { stamp_url: o["stamp_url"] } : {}),
    title: typeof o["title"] === "string" ? o["title"] : "",
    year: typeof o["year"] === "number" ? o["year"] : null,
    medium: typeof o["medium"] === "string" ? o["medium"] : "",
    ...(typeof o["specialty"] === "string" ? { specialty: o["specialty"] } : {}),
    ...(typeof o["materials"] === "string" ? { materials: o["materials"] } : {}),
    dimensions: typeof o["dimensions"] === "string" ? o["dimensions"] : "",
    format: typeof o["format"] === "string" ? o["format"] : "format:original",
    ...(typeof o["piece_image"] === "string" && o["piece_image"] ? { piece_image: o["piece_image"] } : {}),
    ...(typeof o["sale_date"] === "string" && o["sale_date"] ? { sale_date: o["sale_date"] } : {}),
    ...(typeof o["notes"] === "string" && o["notes"] ? { notes: o["notes"] } : {}),
    statement_en: typeof o["statement_en"] === "string" ? o["statement_en"] : certificateCopy.en.defaultStatement.en,
    statement_es: typeof o["statement_es"] === "string" ? o["statement_es"] : certificateCopy.en.defaultStatement.es,
    place: typeof o["place"] === "string" ? o["place"] : "",
    ...(typeof o["issue_date"] === "string" && o["issue_date"] ? { issue_date: o["issue_date"] } : {}),
  };
}