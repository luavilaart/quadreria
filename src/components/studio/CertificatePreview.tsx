import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Wordmark } from "@/components/q/Wordmark";
import { Art } from "@/components/q/Art";
import { asRoomColor } from "@/lib/artist-studio";
import {
  formatEditionText,
  verifyUrlFor,
  type CertificateFields,
  type CertificateLanguage,
  type CertificateStatus,
  type CertificateTemplate,
  type PaperSize,
} from "@/lib/certificates";
import { certificateCopy } from "@/i18n/certificates";
import { cn } from "@/lib/utils";

type Props = {
  code: string;
  template: CertificateTemplate;
  language: CertificateLanguage;
  paper: PaperSize;
  roomColor: string;
  fields: CertificateFields;
  editionNumber: number | null;
  editionSize: number | null;
  collectorName: string | null;
  signatureUrl: string | null;
  issuedAt: string;
  status: CertificateStatus;
  pieceTone?: string;
  pieceShape?: number;
  pieceRatio?: number;
};

/** Printable, gallery-grade Certificate of Authenticity preview in 4 templates. */
export function CertificatePreview(props: Props) {
  const {
    code, template, language, paper, roomColor, fields, editionNumber, editionSize,
    collectorName, signatureUrl, issuedAt, status, pieceTone, pieceShape, pieceRatio,
  } = props;
  const [qrUrl, setQrUrl] = useState<string>("");
  const verifyLang = language === "es" ? "es" : "en";
  const verifyLink = verifyUrlFor(code, verifyLang);

  useEffect(() => {
    let alive = true;
    QRCode.toDataURL(verifyLink, { width: 160, margin: 1, color: { dark: "#1F1B16", light: "#00000000" } })
      .then((url) => { if (alive) setQrUrl(url); })
      .catch(() => { if (alive) setQrUrl(""); });
    return () => { alive = false; };
  }, [verifyLink]);

  const d = certificateCopy.en.doc;
  const isBilingual = template === "bilingual" || language === "both";
  const isEs = language === "es" && !isBilingual;
  const isClassic = template === "classic";
  const isMinimal = template === "minimal";
  const isRoom = template === "room";
  const roomCls = isRoom ? `room-${asRoomColor(roomColor)} bg-room text-room-fg` : "bg-card text-ink";
  const aspectCls = paper === "a4" ? "aspect-[210/297]" : "aspect-[8.5/11]";

  const dateStr = (fields.issue_date || issuedAt.slice(0, 10));
  const editionEn = formatEditionText(fields.format, editionNumber, editionSize, "en");
  const editionEs = formatEditionText(fields.format, editionNumber, editionSize, "es");
  const mediumLine = [fields.medium, fields.specialty, fields.materials].filter(Boolean).join(" · ");

  return (
    <div
      data-paper={paper}
      className={cn(
        "coa-sheet relative mx-auto flex w-full max-w-[640px] flex-col justify-between overflow-hidden rounded-2xl border border-line p-6 sm:p-10 print:max-w-none print:rounded-none print:border-0",
        aspectCls,
        roomCls,
      )}
    >
      <div className={cn("flex h-full flex-col justify-between gap-5", isClassic && "border border-current/25 p-5 sm:p-7")}>
        {/* Header */}
        <div className={cn("flex items-start justify-between gap-4", isClassic && "flex-col items-center text-center")}>
          <div className="space-y-1">
            <Wordmark className="text-xl" />
            <p className="label opacity-75">
              {isBilingual ? `${d.headingEn} / ${d.headingEs}` : isEs ? d.headingEs : d.headingEn}
            </p>
          </div>
          {fields.stamp_url && (
            <img src={fields.stamp_url} alt={fields.artist_name} className="max-h-12 max-w-24 object-contain" />
          )}
        </div>

        {status !== "valid" && (
          <div className="rounded-lg border border-deep-tomato bg-deep-tomato/10 px-3 py-1.5 text-center text-xs font-medium uppercase tracking-widest text-deep-tomato">
            {status}
          </div>
        )}

        {/* Artwork & core metadata */}
        <div className={cn("grid gap-5", isClassic ? "justify-items-center text-center" : "sm:grid-cols-[120px_1fr] sm:items-start")}>
          <div className={cn("w-24 shrink-0 overflow-hidden rounded-lg border border-current/15 bg-wall/40 p-1", isClassic && "w-28")}>
            <Art
              src={fields.piece_image}
              ratio={pieceRatio || 4 / 5}
              tone={asRoomColor(pieceTone ?? roomColor)}
              shape={pieceShape ?? 0}
              title={fields.title}
            />
          </div>

          <div className="min-w-0 space-y-2">
            <h3 className={cn("text-2xl leading-tight sm:text-3xl", isMinimal ? "font-sans font-semibold tracking-tight" : "font-display")}>
              {fields.title || "Untitled"}{fields.year ? <span className="ml-2 text-lg opacity-70">{fields.year}</span> : null}
            </h3>
            <p className="text-base font-medium">{fields.artist_name}</p>

            {isBilingual ? (
              <div className="grid grid-cols-2 gap-3 pt-2 text-left text-xs">
                <dl className="space-y-1 border-r border-current/15 pr-3">
                  <MetaRow label={d.mediumEn} value={mediumLine} />
                  <MetaRow label={d.dimensionsEn} value={fields.dimensions} />
                  <MetaRow label={d.editionEn} value={editionEn} />
                  {collectorName && <MetaRow label={d.collectorEn} value={collectorName} />}
                  {fields.sale_date && <MetaRow label={d.saleDateEn} value={fields.sale_date} />}
                </dl>
                <dl className="space-y-1">
                  <MetaRow label={d.mediumEs} value={mediumLine} />
                  <MetaRow label={d.dimensionsEs} value={fields.dimensions} />
                  <MetaRow label={d.editionEs} value={editionEs} />
                  {collectorName && <MetaRow label={d.collectorEs} value={collectorName} />}
                  {fields.sale_date && <MetaRow label={d.saleDateEs} value={fields.sale_date} />}
                </dl>
              </div>
            ) : (
              <dl className={cn("grid grid-cols-2 gap-x-4 gap-y-1.5 pt-2 text-xs", isClassic && "text-left")}>
                <MetaRow label={isEs ? d.mediumEs : d.mediumEn} value={mediumLine} />
                <MetaRow label={isEs ? d.dimensionsEs : d.dimensionsEn} value={fields.dimensions} />
                <MetaRow label={isEs ? d.editionEs : d.editionEn} value={isEs ? editionEs : editionEn} />
                {collectorName && <MetaRow label={isEs ? d.collectorEs : d.collectorEn} value={collectorName} />}
                {fields.sale_date && <MetaRow label={isEs ? d.saleDateEs : d.saleDateEn} value={fields.sale_date} />}
              </dl>
            )}
          </div>
        </div>

        {/* Statement & notes */}
        <div className={cn("space-y-2 border-y border-current/15 py-3 text-xs leading-relaxed", isClassic && "text-center")}>
          {isBilingual ? (
            <div className="grid gap-3 text-left sm:grid-cols-2">
              <p>{fields.statement_en}</p>
              <p className="opacity-85">{fields.statement_es}</p>
            </div>
          ) : (
            <p>{isEs ? fields.statement_es : fields.statement_en}</p>
          )}
          {fields.notes && <p className="opacity-75">{fields.notes}</p>}
        </div>

        {/* Signature, date/place & QR */}
        <div className="flex items-end justify-between gap-4">
          <div className="min-w-0 space-y-1.5">
            {signatureUrl ? (
              <img src={signatureUrl} alt={fields.artist_name} className="max-h-12 max-w-[160px] object-contain" />
            ) : (
              <div className="h-8 w-36 border-b border-current/35" />
            )}
            <p className="text-xs font-medium">{fields.artist_name}</p>
            <p className="text-[11px] opacity-75">
              {[fields.place, dateStr].filter(Boolean).join(" · ")}
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-end text-right">
            {qrUrl && <img src={qrUrl} alt={code} className="size-16 sm:size-20" />}
            <p className="mt-1 font-mono text-[11px] font-medium tracking-wider">{code}</p>
            <p className="text-[10px] opacity-70">{isEs ? d.verifyEs : d.verifyEn}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetaRow({ label, value }: { label: string; value: string }) {
  if (!value) return null;
  return (
    <div>
      <dt className="text-[10px] uppercase tracking-wider opacity-65">{label}</dt>
      <dd className="font-medium leading-snug">{value}</dd>
    </div>
  );
}