import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { Award, Ban, ExternalLink, Eye, Plus, RefreshCw } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { QButton } from "@/components/q/QButton";
import { useCertificateCopy } from "@/i18n/certificates";
import { useLang } from "@/i18n";
import type { StudioData } from "@/lib/studio";
import {
  buildSaleCertificateDraft,
  formatEditionText,
  isCertificateEligible,
  parseCertificateFields,
  type CertificateRecord,
} from "@/lib/certificates";
import { cn } from "@/lib/utils";
import { CertificateIssuer } from "./CertificateIssuer";
import { Empty, Panel } from "./ui";

type Piece = StudioData["pieces"][number];

const statusStyle: Record<string, string> = {
  valid: "bg-[oklch(0.88_0.06_150)] text-ink",
  revoked: "bg-deep-tomato/15 text-deep-tomato",
  replaced: "bg-line text-stone",
};

export function CertificatesPanel({
  data,
  owner,
  initialPieceId,
  onClearInitialPiece,
}: {
  data: StudioData;
  owner: string;
  initialPieceId?: string | null;
  onClearInitialPiece?: () => void;
}) {
  const c = useCertificateCopy();
  const lang = useLang();
  const qc = useQueryClient();

  const certsQuery = useQuery({
    queryKey: ["certificates", owner],
    enabled: !!owner,
    queryFn: async (): Promise<CertificateRecord[]> => {
      const { data: rows, error } = await supabase
        .from("certificates")
        .select("*")
        .eq("artist_id", owner)
        .order("issued_at", { ascending: false });
      if (error) throw error;
      return (rows ?? []).map((r) => ({
        id: r.id,
        certificate_code: r.certificate_code,
        artist_id: r.artist_id,
        piece_id: r.piece_id,
        template: r.template as CertificateRecord["template"],
        language: r.language as CertificateRecord["language"],
        edition_number: r.edition_number,
        edition_size: r.edition_size,
        collector_name: r.collector_name,
        fields: parseCertificateFields(r.fields),
        signature_url: r.signature_url,
        status: r.status as CertificateRecord["status"],
        replaced_by: r.replaced_by,
        issued_at: r.issued_at,
        revoked_at: r.revoked_at,
        sample: r.sample,
      }));
    },
  });

  const eligiblePieces = data.pieces.filter((p) => isCertificateEligible(p.format_id));
  const initialPiece = initialPieceId ? data.pieces.find((p) => p.id === initialPieceId) ?? null : null;

  const [activePiece, setActivePiece] = useState<Piece | null>(initialPiece);
  const [viewing, setViewing] = useState<CertificateRecord | null>(null);
  const [reissuing, setReissuing] = useState<CertificateRecord | null>(null);
  const [prefill, setPrefill] = useState<{ collector?: string; saleDate?: string }>({});
  const [pickingPiece, setPickingPiece] = useState(false);

  const certs = certsQuery.data ?? [];
  const byId = new Map(certs.map((x) => [x.id, x]));

  function closeIssuer() {
    setActivePiece(null);
    setViewing(null);
    setReissuing(null);
    setPrefill({});
    onClearInitialPiece?.();
  }

  async function revoke(cert: CertificateRecord) {
    if (!window.confirm(c.actions.revokeConfirm)) return;
    const { error } = await supabase
      .from("certificates")
      .update({ status: "revoked", revoked_at: new Date().toISOString() })
      .eq("id", cert.id);
    if (error) { toast.error(error.message); return; }
    await qc.invalidateQueries({ queryKey: ["certificates", owner] });
    toast.success(c.actions.revoked);
  }

  if (activePiece) {
    return (
      <CertificateIssuer
        data={data}
        piece={activePiece}
        existing={certs}
        viewing={viewing}
        reissuingFrom={reissuing}
        prefillCollector={prefill.collector}
        prefillSaleDate={prefill.saleDate}
        onClose={closeIssuer}
      />
    );
  }

  const soldPiece = eligiblePieces.find((p) => p.status === "sold") ?? eligiblePieces[0];

  return (
    <div className="space-y-6">
      <Panel
        title={c.title}
        hint={c.intro}
        badge={
          eligiblePieces.length > 0 ? (
            <QButton type="button" onClick={() => setPickingPiece((v) => !v)} className="btn-primary !py-2 text-sm">
              <Plus className="size-4" aria-hidden />{c.issueNew}
            </QButton>
          ) : undefined
        }
      >
        {pickingPiece && (
          <div className="space-y-2 rounded-2xl border border-line bg-wall p-4">
            <p className="label text-stone">{c.pickPiece}</p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {eligiblePieces.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => { setPickingPiece(false); setActivePiece(p); }}
                    className="flex w-full items-center justify-between rounded-xl border border-line bg-card px-3 py-2.5 text-left text-sm hover:border-ink"
                  >
                    <span className="font-display">{p.title}</span>
                    <span className="text-xs text-stone">{p.size}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {certsQuery.isPending ? (
          <p className="text-sm text-stone">…</p>
        ) : certs.length === 0 ? (
          <Empty>{c.empty}</Empty>
        ) : (
          <ul className="space-y-3">
            {certs.map((cert) => {
              const piece = data.pieces.find((p) => p.id === cert.piece_id);
              const replacedBy = cert.replaced_by ? byId.get(cert.replaced_by) : null;
              return (
                <li key={cert.id} className="rounded-2xl border border-line bg-wall p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-medium">{cert.certificate_code}</span>
                        <span className={cn("label rounded-full px-2 py-0.5 text-[10px]", statusStyle[cert.status] ?? "bg-line")}>
                          {c.status[cert.status]}
                        </span>
                      </div>
                      <p className="font-display text-lg leading-tight">{cert.fields.title}</p>
                      <p className="text-xs text-stone">
                        {formatEditionText(cert.fields.format, cert.edition_number, cert.edition_size, lang)} · {cert.issued_at.slice(0, 10)}
                        {cert.collector_name ? ` · ${cert.collector_name}` : ""}
                      </p>
                      {replacedBy && (
                        <p className="text-xs text-stone">{c.status.replacedBy(replacedBy.certificate_code)}</p>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {piece && (
                        <QButton type="button" onClick={() => { setViewing(cert); setActivePiece(piece); }} className="btn-ghost !py-1.5 text-xs">
                          <Eye className="size-3.5" aria-hidden />{c.actions.print}
                        </QButton>
                      )}
                      <Link to="/verify/$id" params={{ id: cert.certificate_code }} className="btn btn-ghost !py-1.5 text-xs">
                        <ExternalLink className="size-3.5" aria-hidden />{c.verify.button}
                      </Link>
                      {cert.status === "valid" && piece && (
                        <>
                          <QButton type="button" onClick={() => { setReissuing(cert); setActivePiece(piece); }} className="btn-ghost !py-1.5 text-xs">
                            <RefreshCw className="size-3.5" aria-hidden />{c.actions.reissue}
                          </QButton>
                          <QButton type="button" onClick={() => void revoke(cert)} className="btn-ghost !py-1.5 text-xs text-deep-tomato">
                            <Ban className="size-3.5" aria-hidden />{c.actions.revoke}
                          </QButton>
                        </>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </Panel>

      {soldPiece && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-card p-4">
          <div className="space-y-0.5">
            <p className="label text-stone">{c.actions.saleHookLabel}</p>
            <p className="text-sm text-stone">{c.actions.saleHookHint}</p>
          </div>
          <QButton
            type="button"
            onClick={() => {
              const draft = buildSaleCertificateDraft(soldPiece, "Sofía Martínez");
              if (!draft.eligible) return;
              setPrefill({ collector: draft.collectorName, saleDate: draft.saleDate });
              setActivePiece(soldPiece);
            }}
            className="btn-ghost !py-2 text-xs"
          >
            <Award className="size-4" aria-hidden />{c.actions.saleHookAction}
          </QButton>
        </div>
      )}
    </div>
  );
}