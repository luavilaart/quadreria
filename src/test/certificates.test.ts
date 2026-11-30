import { describe, expect, it } from "vitest";
import {
  applyReissue,
  applyRevoke,
  buildSaleCertificateDraft,
  findEditionConflict,
  formatEditionText,
  generateCertificateCode,
  isCertificateEligible,
  toPublicCertificate,
  type CertificateRecord,
} from "@/lib/certificates";

const makeCert = (overrides: Partial<CertificateRecord> = {}): CertificateRecord => ({
  id: "cert-1",
  certificate_code: "QDR-2026-000101",
  artist_id: "artist-1",
  piece_id: "p1",
  template: "classic",
  language: "en",
  edition_number: 3,
  edition_size: 25,
  collector_name: "Ana Gómez",
  fields: {
    artist_name: "Mara Solís",
    title: "Siesta en rosa",
    year: 2026,
    medium: "Painting",
    specialty: "Acrylic",
    materials: "Acrylic on canvas",
    dimensions: "60 × 75 cm",
    format: "format:limited-edition",
    notes: "Private framing note for collector",
    statement_en: "I hereby certify that this is an original work created by me.",
    statement_es: "Certifico que esta es una obra original creada por mí.",
    place: "Tegucigalpa",
  },
  signature_url: "artist-1/signature.png",
  status: "valid",
  replaced_by: null,
  issued_at: "2026-10-12T15:00:00Z",
  revoked_at: null,
  sample: false,
  ...overrides,
});

describe("Certificate of authenticity rules", () => {
  it("allows only eligible physical/recorded formats and blocks showcase-only", () => {
    for (const ok of [
      "format:original",
      "format:limited-edition",
      "format:print",
      "format:poster",
      "format:book-zine",
      "format:recording",
      "format:functional-object",
    ]) {
      expect(isCertificateEligible(ok)).toBe(true);
    }
    expect(isCertificateEligible("format:showcase-only")).toBe(false);
    expect(isCertificateEligible("format:digital-download")).toBe(false);
    expect(isCertificateEligible(null)).toBe(false);
  });

  it("detects duplicate edition numbers among active certificates for the same piece", () => {
    const active = makeCert({ id: "c1", piece_id: "p1", edition_number: 3, status: "valid" });
    const revoked = makeCert({ id: "c2", piece_id: "p1", edition_number: 4, status: "revoked" });
    const otherPiece = makeCert({ id: "c3", piece_id: "p2", edition_number: 5, status: "valid" });

    expect(findEditionConflict([active, revoked, otherPiece], "p1", 3)?.id).toBe("c1");
    expect(findEditionConflict([active, revoked, otherPiece], "p1", 4)).toBeNull();
    expect(findEditionConflict([active, revoked, otherPiece], "p1", 5)).toBeNull();
    // Reissuing the same certificate excludes itself from conflict
    expect(findEditionConflict([active], "p1", 3, "c1")).toBeNull();
  });

  it("revokes and reissues while keeping replacement history", () => {
    const original = makeCert({ id: "c1", certificate_code: "QDR-2026-000101" });
    const revoked = applyRevoke(original, "2026-11-01T12:00:00Z");
    expect(revoked.status).toBe("revoked");
    expect(revoked.revoked_at).toBe("2026-11-01T12:00:00Z");

    const replacement = makeCert({ id: "c2", certificate_code: "QDR-2026-000202" });
    const { oldCert, newCert } = applyReissue(original, replacement, "2026-11-02T12:00:00Z");
    expect(oldCert.status).toBe("replaced");
    expect(oldCert.replaced_by).toBe("c2");
    expect(newCert.status).toBe("valid");
  });

  it("strips collector_name, signature_url, and private notes from public verification data", () => {
    const cert = makeCert();
    const pub = toPublicCertificate(cert, { artist_handle: "mara", room_color: "blush" });

    expect(pub.certificate_code).toBe("QDR-2026-000101");
    expect(pub.artist_name).toBe("Mara Solís");
    expect(pub.artist_handle).toBe("mara");
    expect(pub.piece_title).toBe("Siesta en rosa");
    expect("collector_name" in pub).toBe(false);
    expect("signature_url" in pub).toBe(false);
    expect("notes" in pub).toBe(false);
    expect(JSON.stringify(pub)).not.toContain("Ana Gómez");
    expect(JSON.stringify(pub)).not.toContain("signature.png");
    expect(JSON.stringify(pub)).not.toContain("Private framing note");
  });

  it("formats edition labels, certificate codes, and post-sale drafts", () => {
    expect(formatEditionText("format:original", 1, 1, "en")).toBe("Original, 1 of 1");
    expect(formatEditionText("format:limited-edition", 3, 25, "es")).toBe("Edición 3 / 25");
    expect(generateCertificateCode(2026, 123)).toBe("QDR-2026-000123");

    const draft = buildSaleCertificateDraft({ id: "p1", title: "Siesta en rosa", format_id: "format:original" }, "Sofía Martínez", "2026-11-30");
    expect(draft).toEqual({ pieceId: "p1", eligible: true, collectorName: "Sofía Martínez", saleDate: "2026-11-30" });
  });
});