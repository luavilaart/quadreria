import { useState } from "react";
import { toast } from "sonner";
import { Copy, Share2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { QButton } from "./QButton";
import { facebookUrl, whatsappUrl } from "@/lib/marketplace";
import { useMarketplaceCopy } from "@/i18n/marketplace";

function WhatsAppIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-current">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3a.5.5 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3Z" />
    </svg>
  );
}

/** Opens the phone's own share sheet, with the cover image attached when the browser allows files. */
async function nativeShare(text: string, url: string, image?: string) {
  const data: ShareData = { title: text, text, url };
  if (image) {
    try {
      const blob = await (await fetch(image)).blob();
      const file = new File([blob], "quadreria.jpg", { type: blob.type || "image/jpeg" });
      if (navigator.canShare?.({ files: [file] })) data.files = [file];
    } catch { /* share without the image */ }
  }
  try { await navigator.share(data); } catch { /* closed by the person */ }
}

/** WhatsApp first, then the phone's share sheet, Facebook and copy link. */
export function ShareOptions({ text, url, image }: { text: string; url: string; image?: string | undefined }) {
  const c = useMarketplaceCopy().share;
  const canNative = typeof navigator !== "undefined" && typeof navigator.share === "function";
  async function copy() {
    try { await navigator.clipboard.writeText(url); toast.success(c.copied); } catch { toast.error(url); }
  }
  return (
    <div className="flex flex-col gap-2">
      <a href={whatsappUrl(text, url)} target="_blank" rel="noreferrer" className="btn btn-primary w-full gap-2"><WhatsAppIcon />{c.whatsapp}</a>
      <div className="grid grid-cols-2 gap-2">
        {canNative
          ? <QButton onClick={() => void nativeShare(text, url, image)} className="btn-ghost w-full"><Share2 />{c.more}</QButton>
          : <a href={facebookUrl(url)} target="_blank" rel="noreferrer" className="btn btn-ghost w-full">{c.facebook}</a>}
        <QButton onClick={() => void copy()} className="btn-ghost w-full"><Copy />{c.copy}</QButton>
      </div>
    </div>
  );
}

/** Shown right after an artist publishes a piece. */
export function ShareSheet({ open, onClose, text, url, image }: { open: boolean; onClose: () => void; text: string; url: string; image?: string | undefined }) {
  const c = useMarketplaceCopy().share;
  return (
    <Dialog open={open} onOpenChange={(o) => { if (!o) onClose(); }}>
      <DialogContent className="max-w-sm rounded-2xl bg-card text-ink">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">{c.title}</DialogTitle>
          <DialogDescription>{c.body}</DialogDescription>
        </DialogHeader>
        {image && <img src={image} alt="" className="mx-auto max-h-48 rounded-lg object-contain" />}
        <ShareOptions text={text} url={url} image={image} />
        <QButton onClick={onClose} className="btn-ghost w-full">{c.done}</QButton>
      </DialogContent>
    </Dialog>
  );
}

/** A small share button for the piece page that opens the same options. */
export function ShareButton({ text, url, image }: { text: string; url: string; image?: string | undefined }) {
  const c = useMarketplaceCopy().share;
  const [open, setOpen] = useState(false);
  return (
    <>
      <QButton aria-label={c.shareLabel} title={c.shareLabel} onClick={() => setOpen(true)} className="!p-2 h-10 w-10 shrink-0 rounded-full border border-line bg-card text-ink"><Share2 aria-hidden className="h-5 w-5" /></QButton>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-sm rounded-2xl bg-card text-ink">
          <DialogHeader><DialogTitle className="font-display text-2xl">{c.shareLabel}</DialogTitle><DialogDescription className="sr-only">{text}</DialogDescription></DialogHeader>
          <ShareOptions text={text} url={url} image={image} />
        </DialogContent>
      </Dialog>
    </>
  );
}
