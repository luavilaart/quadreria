import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Eraser, PenTool, Save, Upload } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { QButton } from "@/components/q/QButton";
import { useCertificateCopy } from "@/i18n/certificates";
import { cn } from "@/lib/utils";

type Props = {
  artistId: string;
  value: string | null;
  onChange: (previewUrl: string | null, storagePath?: string | null) => void;
};

/** Draw on screen or upload a signature image; saves privately to artist-signatures bucket. */
export function SignaturePad({ artistId, value, onChange }: Props) {
  const c = useCertificateCopy();
  const [mode, setMode] = useState<"draw" | "upload">("draw");
  const [drawing, setDrawing] = useState(false);
  const [hasStroke, setHasStroke] = useState(false);
  const [saving, setSaving] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = "#1F1B16";
  }, [mode]);

  function point(e: React.PointerEvent<HTMLCanvasElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const scaleX = e.currentTarget.width / rect.width;
    const scaleY = e.currentTarget.height / rect.height;
    return { x: (e.clientX - rect.left) * scaleX, y: (e.clientY - rect.top) * scaleY };
  }

  function onDown(e: React.PointerEvent<HTMLCanvasElement>) {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = point(e);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    setDrawing(true);
    setHasStroke(true);
  }

  function onMove(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawing) return;
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const p = point(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  }

  function onUp() {
    if (!drawing) return;
    setDrawing(false);
    const url = canvasRef.current?.toDataURL("image/png") ?? null;
    if (url) onChange(url);
  }

  function clearCanvas() {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (canvas && ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasStroke(false);
    onChange(null, null);
  }

  async function uploadBlob(blob: Blob, ext = "png") {
    if (!artistId) return;
    setSaving(true);
    const path = `${artistId}/signature.${ext}`;
    const { error: upErr } = await supabase.storage
      .from("artist-signatures")
      .upload(path, blob, { upsert: true, contentType: blob.type || "image/png" });
    if (upErr) {
      setSaving(false);
      toast.error(upErr.message);
      return;
    }
    await supabase.from("profiles").update({ signature_path: path }).eq("id", artistId);
    const { data: signed } = await supabase.storage.from("artist-signatures").createSignedUrl(path, 3600);
    setSaving(false);
    onChange(signed?.signedUrl ?? value, path);
    toast.success(c.fields.savedSig);
  }

  async function saveDrawn() {
    const canvas = canvasRef.current;
    if (!canvas || !hasStroke) return;
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
    if (blob) await uploadBlob(blob, "png");
  }

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") onChange(reader.result);
    };
    reader.readAsDataURL(file);
    const ext = file.name.split(".").pop()?.toLowerCase() || "png";
    await uploadBlob(file, ["png", "jpg", "jpeg", "webp", "svg"].includes(ext) ? ext : "png");
  }

  return (
    <div className="space-y-3 rounded-2xl border border-line bg-wall p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="label text-stone">{c.fields.signature}</span>
        <div className="flex gap-1.5">
          <button type="button" onClick={() => setMode("draw")} className={cn("chip !py-1 text-xs", mode === "draw" && "chip-on")}>
            <PenTool className="mr-1 inline size-3.5" aria-hidden />{c.fields.drawSig}
          </button>
          <button type="button" onClick={() => setMode("upload")} className={cn("chip !py-1 text-xs", mode === "upload" && "chip-on")}>
            <Upload className="mr-1 inline size-3.5" aria-hidden />{c.fields.uploadSig}
          </button>
        </div>
      </div>

      {mode === "draw" ? (
        <div className="space-y-2">
          <canvas
            ref={canvasRef}
            width={520}
            height={140}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerLeave={onUp}
            className="h-28 w-full touch-none rounded-xl border border-line bg-card"
          />
          <div className="flex flex-wrap items-center gap-2">
            <QButton type="button" onClick={clearCanvas} className="btn-ghost !py-1.5 text-xs">
              <Eraser className="size-3.5" aria-hidden />{c.fields.clearSig}
            </QButton>
            <QButton type="button" disabled={saving || !hasStroke} onClick={() => void saveDrawn()} className="btn-ghost !py-1.5 text-xs">
              <Save className="size-3.5" aria-hidden />{c.fields.saveSig}
            </QButton>
          </div>
        </div>
      ) : (
        <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-line bg-card px-4 py-6 text-sm hover:border-ink">
          <Upload className="size-4" aria-hidden />
          <span>{c.fields.uploadSig}</span>
          <input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" onChange={(e) => void onFile(e)} className="sr-only" />
        </label>
      )}

      {value && (
        <div className="flex items-center justify-between rounded-xl border border-line bg-card px-3 py-2">
          <img src={value} alt={c.fields.signature} className="max-h-12 max-w-[180px] object-contain" />
          <button type="button" onClick={() => onChange(null, null)} className="text-xs text-stone hover:text-deep-tomato">
            {c.fields.removeStamp}
          </button>
        </div>
      )}
      <p className="text-xs text-stone">{c.fields.sigHint}</p>
    </div>
  );
}