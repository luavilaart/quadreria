import { Link } from "@tanstack/react-router";
import { Ban, ExternalLink, RefreshCw, ShieldCheck } from "lucide-react";
import { Page, SampleBadge } from "./Shell";
import { Art } from "./Art";
import { asRoomColor } from "@/lib/artist-studio";
import { formatEditionText, type PublicCertificate } from "@/lib/certificates";
import { certificateCopy } from "@/i18n/certificates";
import type { Lang } from "@/i18n";
import { cn } from "@/lib/utils";

export function VerifyCertificatePage({
  cert,
  code,
  lang,
}: {
  cert: PublicCertificate | null;
  code: string;
  lang: Lang;
}) {
  const c = certificateCopy[lang];
  const replaceRoute = lang === "es" ? "/es/verificar/$id" : "/verify/$id";

  return (
    <Page>
      <div className="mx-auto max-w-2xl px-5 py-12">
        <p className="label text-stone">{c.verify.title}</p>
        <h1 className="mt-1 font-mono text-2xl sm:text-3xl">{code}</h1>

        {!cert ? (
          <div className="mt-6 rounded-2xl border border-line bg-card p-6">
            <p className="text-stone">{c.verify.notFound}</p>
          </div>
        ) : (
          <div className="mt-6 space-y-6 rounded-2xl border border-line bg-card p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium",
                  cert.status === "valid" && "bg-[oklch(0.88_0.06_150)] text-ink",
                  cert.status === "revoked" && "bg-deep-tomato/15 text-deep-tomato",
                  cert.status === "replaced" && "bg-line text-ink",
                )}
              >
                {cert.status === "valid" && <ShieldCheck className="size-4" aria-hidden />}
                {cert.status === "revoked" && <Ban className="size-4" aria-hidden />}
                {cert.status === "replaced" && <RefreshCw className="size-4" aria-hidden />}
                {c.status[cert.status]}
              </span>
              {cert.sample && <SampleBadge />}
            </div>

            {cert.status === "replaced" && cert.replaced_by_code && (
              <p className="rounded-xl border border-line bg-wall px-4 py-3 text-sm">
                {c.status.replacedBy(cert.replaced_by_code)}{" "}
                <Link to={replaceRoute} params={{ id: cert.replaced_by_code }} className="link font-mono">
                  {cert.replaced_by_code}
                </Link>
              </p>
            )}

            <div className="grid gap-5 sm:grid-cols-[140px_1fr]">
              <div className="w-32 rounded-xl border border-line bg-wall p-1.5 sm:w-full">
                <Art src={cert.piece_image ?? undefined} ratio={4 / 5} tone={asRoomColor(cert.room_color)} shape={0} title={cert.piece_title} />
              </div>
              <div className="space-y-3">
                <div>
                  <h2 className="font-display text-3xl leading-tight">
                    {cert.piece_title}{cert.piece_year ? <span className="ml-2 text-xl text-stone">{cert.piece_year}</span> : null}
                  </h2>
                  <p className="mt-1 text-base">{cert.artist_name}</p>
                </div>

                <dl className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <dt className="label text-stone">{lang === "es" ? c.doc.editionEs : c.doc.editionEn}</dt>
                    <dd>{formatEditionText(cert.format, cert.edition_number, cert.edition_size, lang)}</dd>
                  </div>
                  <div>
                    <dt className="label text-stone">{c.verify.issuedOn}</dt>
                    <dd>{cert.issued_at.slice(0, 10)}</dd>
                  </div>
                  {cert.medium && (
                    <div>
                      <dt className="label text-stone">{lang === "es" ? c.doc.mediumEs : c.doc.mediumEn}</dt>
                      <dd>{[cert.medium, cert.specialty, cert.materials].filter(Boolean).join(" · ")}</dd>
                    </div>
                  )}
                  {cert.dimensions && (
                    <div>
                      <dt className="label text-stone">{lang === "es" ? c.doc.dimensionsEs : c.doc.dimensionsEn}</dt>
                      <dd>{cert.dimensions}</dd>
                    </div>
                  )}
                </dl>
              </div>
            </div>

            {cert.artist_handle && (
              <div className="flex flex-wrap gap-3 border-t border-line pt-5">
                <Link to={lang === "es" ? "/es/a/$handle" : "/a/$handle"} params={{ handle: cert.artist_handle }} className="btn btn-primary">
                  {c.verify.visitRoom}
                </Link>
                <Link to={lang === "es" ? "/es/a/$handle/p/$id" : "/a/$handle/p/$id"} params={{ handle: cert.artist_handle, id: cert.piece_id }} className="btn btn-ghost">
                  <ExternalLink className="size-4" aria-hidden />{c.verify.viewPiece}
                </Link>
              </div>
            )}

            <p className="text-xs text-stone">{c.verify.privacyNote}</p>
          </div>
        )}
      </div>
    </Page>
  );
}