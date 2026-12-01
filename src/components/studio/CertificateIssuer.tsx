import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { ArrowLeft, ExternalLink, Mail, Printer, RefreshCw, ShieldAlert, ShieldCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { QButton } from "@/components/q/QButton";
import { useCertificateCopy } from "@/i18n/certificates";
import type { StudioData } from "@/lib/studio";
import {
  CERTIFICATE_LANGUAGES,
  CERTIFICATE_TEMPLATES,
  findEditionConflict,
  generateCertificateCode,
  isCertificateEligible,
  parseCertificateFields,
  type CertificateFields,
  type CertificateLanguage,
  type CertificateRecord,
  type CertificateTemplate,
  type PaperSize,
} from "@/lib/certificates";
import { cn } from "@/lib/utils";
import { CertificatePreview } from "./CertificatePreview";
import { SignaturePad } from "./SignaturePad";
import { Panel } from "./ui";

type Piece = StudioData["pieces"][number];

type Props = {
  data: StudioData;
  piece: Piece;
  existing: CertificateRecord[];
  viewing?: CertificateRecord | null;
  reissuingFrom?: CertificateRecord | null;
  prefillCollector?: string | undefined;
  prefillSaleDate?: string | undefined;
  onClose: () => void;
};

const inputCls = "w-full rounded-xl border border-line bg-wall px-3 py-2 text-sm";

export function CertificateIssuer({
  data, piece, existing, viewing, reissuingFrom, prefillCollector, prefillSaleDate, onClose,
}: Props) {
  const c = useCertificateCopy();
  const qc = useQueryClient();
  const profile = data.profile;
  const room = data.room;
  const locked = Boolean(viewing);
  const baseCert = viewing ?? reissuingFrom ?? null;
  const baseFields = baseCert ? parseCertificateFields(baseCert.fields) : null;

  const [code] = useState(() => viewing?.certificate_code ?? generateCertificateCode());
  const [template, setTemplate] = useState<CertificateTemplate>(
    () => (baseCert?.template ?? (profile?.default_coa_template as CertificateTemplate) ?? "classic"),
  );
  const [language, setLanguage] = useState<CertificateLanguage>(
    () => baseCert?.language ?? "en",
  );
  const [paper, setPaper] = useState<PaperSize>("a4");
  const [editionNumber, setEditionNumber] = useState<string>(
    () => (baseCert?.edition_number != null ? String(baseCert.edition_number) : piece.format_id === "format:original" ? "1" : ""),
  );
  const [editionSize, setEditionSize] = useState<string>(
    () => (baseCert?.edition_size != null ? String(baseCert.edition_size) : piece.edition_size != null ? String(piece.edition_size) : piece.format_id === "format:original" ? "1" : ""),
  );
  const [collectorName, setCollectorName] = useState<string>(
    () => prefillCollector ?? baseCert?.collector_name ?? "",
  );
  const [fields, setFields] = useState<CertificateFields>(() => {
    const stamp = baseFields?.stamp_url ?? profile?.stamp_url;
    const img = baseFields?.piece_image ?? piece.images[0];
    const saleDate = prefillSaleDate ?? baseFields?.sale_date;
    return {
      artist_name: baseFields?.artist_name ?? profile?.display_name ?? "",
      ...(stamp ? { stamp_url: stamp } : {}),
      title: baseFields?.title ?? piece.title,
      year: baseFields?.year ?? piece.year ?? new Date().getFullYear(),
      medium: baseFields?.medium ?? piece.medium,
      specialty: baseFields?.specialty ?? "",
      materials: baseFields?.materials ?? "",
      dimensions: baseFields?.dimensions ?? piece.size,
      format: baseFields?.format ?? piece.format_id,
      ...(img ? { piece_image: img } : {}),
      ...(saleDate ? { sale_date: saleDate } : {}),
      notes: baseFields?.notes ?? "",
      statement_en: baseFields?.statement_en ?? c.defaultStatement.en,
      statement_es: baseFields?.statement_es ?? c.defaultStatement.es,
      place: baseFields?.place ?? profile?.city ?? piece.city ?? "",
      issue_date: baseFields?.issue_date ?? new Date().toISOString().slice(0, 10),
    };
  });
  const [signatureUrl, setSignatureUrl] = useState<string | null>(baseCert?.signature_url ?? null);
  const [signaturePath, setSignaturePath] = useState<string | null>(profile?.signature_path ?? null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const path = profile?.signature_path;
    if (!path || signatureUrl) return;
    void supabase.storage.from("artist-signatures").createSignedUrl(path, 3600).then(({ data: s }) => {
      if (s?.signedUrl) setSignatureUrl(s.signedUrl);
    });
  }, [profile?.signature_path, signatureUrl]);

  const edNum = editionNumber.trim() === "" ? null : Number(editionNumber);
  const edSize = editionSize.trim() === "" ? null : Number(editionSize);
  const conflict = !locked
    ? findEditionConflict(existing, piece.id, edNum, reissuingFrom?.id)
    : null;
  const needsEdition = piece.format_id === "format:limited-edition" && (edNum === null || Number.isNaN(edNum) || edNum <= 0);

  function patchField<K extends keyof CertificateFields>(k: K, v: CertificateFields[K]) {
    setFields((prev) => ({ ...prev, [k]: v }));
  }

  async function saveDefaultTemplate() {
    if (!profile?.id) return;
    const { error } = await supabase.from("profiles").update({ default_coa_template: template }).eq("id", profile.id);
    if (error) { toast.error(error.message); return; }
    await qc.invalidateQueries({ queryKey: ["studio"] });
    toast.success(c.templates.defaultSaved);
  }

  async function uploadStamp(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !profile?.id) return;
    const ext = file.name.split(".").pop()?.toLowerCase() || "png";
    const path = `${profile.id}/stamp-${Date.now()}.${ext}`;
    const { error } = await supabase.storage.from("profile-photos").upload(path, file, { upsert: true });
    if (error) { toast.error(error.message); return; }
    const { data: pub } = supabase.storage.from("profile-photos").getPublicUrl(path);
    patchField("stamp_url", pub.publicUrl);
    await supabase.from("profiles").update({ stamp_url: pub.publicUrl }).eq("id", profile.id);
  }

  async function issue() {
    if (!profile?.id) return;
    if (!isCertificateEligible(piece.format_id)) { toast.error(c.ineligible); return; }
    if (needsEdition) { toast.error(c.fields.editionRequired); return; }
    if (conflict) { toast.error(c.fields.editionConflict(conflict.certificate_code)); return; }

    setBusy(true);
    if (reissuingFrom) {
      const { error } = await supabase.rpc("reissue_certificate", {
        p_old_id: reissuingFrom.id,
        p_new_code: code,
        p_template: template,
        p_language: language,
        p_edition_number: (edNum ?? null) as unknown as number,
        p_edition_size: (edSize ?? null) as unknown as number,
        p_collector_name: (collectorName.trim() || null) as unknown as string,
        p_fields: fields,
        p_signature_url: (signaturePath ?? null) as unknown as string,
      });
      setBusy(false);
      if (error) { toast.error(error.message); return; }
      await qc.invalidateQueries({ queryKey: ["certificates", profile.id] });
      toast.success(c.actions.reissued);
      onClose();
      return;
    }

    const { error } = await supabase.from("certificates").insert({
      certificate_code: code,
      artist_id: profile.id,
      piece_id: piece.id,
      template,
      language,
      edition_number: edNum,
      edition_size: edSize,
      collector_name: collectorName.trim() || null,
      fields,
      signature_url: signaturePath,
      status: "valid",
    });
    setBusy(false);
    if (error) { toast.error(error.message); return; }
    await qc.invalidateQueries({ queryKey: ["certificates", profile.id] });
    toast.success(c.actions.issued);
    onClose();
  }

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <QButton type="button" onClick={onClose} className="btn-ghost !py-2 text-sm">
          <ArrowLeft className="size-4" aria-hidden />{c.backToList}
        </QButton>
        <div className="flex flex-wrap gap-2">
          {viewing && (
            <Link to="/verify/$id" params={{ id: viewing.certificate_code }} className="btn btn-ghost !py-2 text-sm">
              <ExternalLink className="size-4" aria-hidden />{c.actions.openVerify}
            </Link>
          )}
          <QButton type="button" onClick={() => window.print()} className="btn-ghost !py-2 text-sm">
            <Printer className="size-4" aria-hidden />{c.actions.print}
          </QButton>
          <QButton type="button" onClick={() => toast.info(c.actions.emailStub)} className="btn-ghost !py-2 text-sm">
            <Mail className="size-4" aria-hidden />{c.actions.emailCollector}
          </QButton>
        </div>
      </div>

      {locked && <p className="no-print rounded-xl border border-line bg-wall px-4 py-3 text-sm text-stone">{c.actions.locked}</p>}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        {/* Controls */}
        <div className="no-print space-y-5">
          <Panel title={c.templates.label}>
            <div className="grid grid-cols-2 gap-2">
              {CERTIFICATE_TEMPLATES.map((t) => (
                <button key={t} type="button" onClick={() => setTemplate(t)}
                  className={cn("rounded-xl border p-3 text-left transition-colors", template === t ? "border-ink bg-wall" : "border-line bg-card hover:border-ink")}>
                  <span className="block font-medium text-sm">{c.templates[t].name}</span>
                  <span className="block text-xs text-stone">{c.templates[t].desc}</span>
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="label text-stone">{c.languages.label}</span>
                {CERTIFICATE_LANGUAGES.map((l) => (
                  <button key={l} type="button" onClick={() => setLanguage(l)} className={cn("chip !py-1 text-xs", language === l && "chip-on")}>
                    {c.languages[l]}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <span className="label text-stone">{c.paper.label}</span>
                {(["a4", "letter"] as const).map((p) => (
                  <button key={p} type="button" onClick={() => setPaper(p)} className={cn("chip !py-1 text-xs", paper === p && "chip-on")}>
                    {c.paper[p]}
                  </button>
                ))}
              </div>
            </div>
            {!locked && (
              <button type="button" onClick={() => void saveDefaultTemplate()} className="link text-xs">
                {c.templates.setDefault}
              </button>
            )}
          </Panel>

          <Panel title={piece.title}>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="space-y-1 text-xs">
                <span className="label text-stone">{c.fields.artistName}</span>
                <input disabled={locked} value={fields.artist_name} onChange={(e) => patchField("artist_name", e.target.value)} className={inputCls} />
              </label>
              <label className="space-y-1 text-xs">
                <span className="label text-stone">{c.fields.title}</span>
                <input disabled={locked} value={fields.title} onChange={(e) => patchField("title", e.target.value)} className={inputCls} />
              </label>
              <label className="space-y-1 text-xs">
                <span className="label text-stone">{c.fields.year}</span>
                <input disabled={locked} type="number" value={fields.year ?? ""} onChange={(e) => patchField("year", e.target.value ? Number(e.target.value) : null)} className={inputCls} />
              </label>
              <label className="space-y-1 text-xs">
                <span className="label text-stone">{c.fields.dimensions}</span>
                <input disabled={locked} value={fields.dimensions} onChange={(e) => patchField("dimensions", e.target.value)} className={inputCls} />
              </label>
              <label className="space-y-1 text-xs">
                <span className="label text-stone">{c.fields.medium}</span>
                <input disabled={locked} value={fields.medium} onChange={(e) => patchField("medium", e.target.value)} className={inputCls} />
              </label>
              <label className="space-y-1 text-xs">
                <span className="label text-stone">{c.fields.specialty}</span>
                <input disabled={locked} value={fields.specialty ?? ""} onChange={(e) => patchField("specialty", e.target.value)} className={inputCls} />
              </label>
              <label className="space-y-1 text-xs sm:col-span-2">
                <span className="label text-stone">{c.fields.materials}</span>
                <input disabled={locked} value={fields.materials ?? ""} onChange={(e) => patchField("materials", e.target.value)} className={inputCls} />
              </label>
              <label className="space-y-1 text-xs">
                <span className="label text-stone">{c.fields.editionNumber}</span>
                <input disabled={locked} type="number" min={1} value={editionNumber} onChange={(e) => setEditionNumber(e.target.value)} className={inputCls} />
              </label>
              <label className="space-y-1 text-xs">
                <span className="label text-stone">{c.fields.editionSize}</span>
                <input disabled={locked} type="number" min={1} value={editionSize} onChange={(e) => setEditionSize(e.target.value)} className={inputCls} />
              </label>
            </div>

            {needsEdition && <p role="alert" className="text-xs text-deep-tomato">{c.fields.editionRequired}</p>}
            {conflict && (
              <p role="alert" className="flex items-center gap-1.5 text-xs text-deep-tomato">
                <ShieldAlert className="size-4 shrink-0" aria-hidden />{c.fields.editionConflict(conflict.certificate_code)}
              </p>
            )}

            <div className="grid gap-3 pt-2 sm:grid-cols-2">
              <label className="space-y-1 text-xs">
                <span className="label text-stone">{c.fields.collectorName}</span>
                <input disabled={locked} value={collectorName} onChange={(e) => setCollectorName(e.target.value)} className={inputCls} />
              </label>
              <label className="space-y-1 text-xs">
                <span className="label text-stone">{c.fields.saleDate}</span>
                <input disabled={locked} type="date" value={fields.sale_date ?? ""} onChange={(e) => patchField("sale_date", e.target.value)} className={inputCls} />
              </label>
              <label className="space-y-1 text-xs">
                <span className="label text-stone">{c.fields.place}</span>
                <input disabled={locked} value={fields.place} onChange={(e) => patchField("place", e.target.value)} className={inputCls} />
              </label>
              <label className="space-y-1 text-xs">
                <span className="label text-stone">{c.fields.issueDate}</span>
                <input disabled={locked} type="date" value={fields.issue_date ?? ""} onChange={(e) => patchField("issue_date", e.target.value)} className={inputCls} />
              </label>
              <label className="space-y-1 text-xs sm:col-span-2">
                <span className="label text-stone">{c.fields.notes}</span>
                <input disabled={locked} value={fields.notes ?? ""} onChange={(e) => patchField("notes", e.target.value)} className={inputCls} />
              </label>
              <label className="space-y-1 text-xs sm:col-span-2">
                <span className="label text-stone">{c.fields.statementEn}</span>
                <textarea disabled={locked} rows={2} value={fields.statement_en} onChange={(e) => patchField("statement_en", e.target.value)} className={inputCls} />
              </label>
              <label className="space-y-1 text-xs sm:col-span-2">
                <span className="label text-stone">{c.fields.statementEs}</span>
                <textarea disabled={locked} rows={2} value={fields.statement_es} onChange={(e) => patchField("statement_es", e.target.value)} className={inputCls} />
              </label>
            </div>

            {!locked && (
              <div className="space-y-3 pt-2">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="label text-stone">{c.fields.stamp}</span>
                  <label className="btn btn-ghost cursor-pointer !py-1.5 text-xs">
                    {c.fields.uploadStamp}
                    <input type="file" accept="image/*" onChange={(e) => void uploadStamp(e)} className="sr-only" />
                  </label>
                  {fields.stamp_url && (
                    <button type="button" onClick={() => patchField("stamp_url", "")} className="text-xs text-stone hover:text-deep-tomato">
                      {c.fields.removeStamp}
                    </button>
                  )}
                </div>
                <SignaturePad
                  artistId={profile?.id ?? ""}
                  value={signatureUrl}
                  onChange={(url, path) => {
                    setSignatureUrl(url);
                    if (path !== undefined) setSignaturePath(path);
                  }}
                />
                <QButton
                  type="button"
                  disabled={busy || needsEdition || Boolean(conflict)}
                  onClick={() => void issue()}
                  className="btn-primary w-full justify-center"
                >
                  {reissuingFrom ? <RefreshCw className="size-4" aria-hidden /> : <ShieldCheck className="size-4" aria-hidden />}
                  {busy ? (reissuingFrom ? c.actions.reissuing : c.actions.issuing) : (reissuingFrom ? c.actions.reissue : c.actions.issue)}
                </QButton>
              </div>
            )}
          </Panel>
        </div>

        {/* Live printable preview */}
        <div className="space-y-2">
          <p className="no-print label text-stone">{c.actions.preview}</p>
          <CertificatePreview
            code={code}
            template={template}
            language={language}
            paper={paper}
            roomColor={room?.room_color ?? "cream"}
            fields={fields}
            editionNumber={edNum}
            editionSize={edSize}
            collectorName={collectorName || null}
            signatureUrl={signatureUrl}
            issuedAt={viewing?.issued_at ?? new Date().toISOString()}
            status={viewing?.status ?? "valid"}
            pieceTone={piece.tone}
            pieceShape={piece.shape}
            pieceRatio={Number(piece.ratio) || 4 / 5}
          />
        </div>
      </div>
    </div>
  );
}