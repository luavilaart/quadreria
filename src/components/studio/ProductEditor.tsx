import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { ArrowLeft, ArrowRight, Camera, Check, Circle, ImagePlus, Star, Trash2, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { uploadImage, useAccount } from "@/components/q/AccountProvider";
import { ShareSheet } from "@/components/q/ShareSheet";
import { compressImage } from "@/lib/compress-image";
import { listingChecklist, money, payoutPreview, readyToPublish } from "@/lib/marketplace";
import { usePlan } from "@/lib/plan";
import { useMarketplaceCopy } from "@/i18n/marketplace";
import { QButton } from "@/components/q/QButton";
import { useTaxonomy } from "@/components/q/TaxonomyProvider";
import { activeEntries, label } from "@/data/taxonomy";
import { addTag, imageRatio, move, refreshStudio } from "@/lib/artist-studio";
import type { StudioData } from "@/lib/studio";
import { useT } from "@/i18n";
import { useStudioCopy } from "@/i18n/studio";
import { cn } from "@/lib/utils";
import { AreaField, Field, inputClass, Panel, SaveButton, SelectField, TextField, Toggle } from "./ui";

type Piece = StudioData["pieces"][number];
type PieceInsert = Database["public"]["Tables"]["pieces"]["Insert"];
export const pieceStatuses = ["draft", "available", "sold", "hidden"] as const;
const currencies = ["USD", "HNL", "GTQ", "MXN", "CAD", "EUR"];
const num = (v: string) => (v.trim() === "" ? null : Number(v));
const str = (v: number | null | undefined) => (v === null || v === undefined ? "" : String(v));
export const pieceConditions = ["", "new", "excellent", "good", "fair"] as const;
/** Yes / No / Not said, stored as true / false / null. */
const triToValue = (v: boolean | null | undefined) => (v === true ? "yes" : v === false ? "no" : "");
const valueToTri = (v: string) => (v === "yes" ? true : v === "no" ? false : null);
const shapeOf = (r: number) => (r > 1.05 ? "landscape" : r < 0.95 ? "portrait" : "square");

/** Loads an image URL just to read its shape, so the cover keeps its real proportions. */
function urlRatio(url: string): Promise<number> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : 1);
    img.onerror = () => resolve(1);
    img.src = url;
  });
}

/** Shopify-style piece editor: images, pricing, organization, stock, details and status. */
export function ProductEditor({ piece, owner, handle, city, collections, onClose }: {
  piece: Piece | null; owner: string; handle: string; city: string; collections: string[]; onClose: () => void;
}) {
  const t = useT();
  const c = useStudioCopy();
  const p = c.product;
  const m = useMarketplaceCopy();
  const plan = usePlan();
  const { profile } = useAccount();
  const { state, lang } = useTaxonomy();
  const qc = useQueryClient();
  const mediums = activeEntries(state.taxonomy, "medium");

  const [title, setTitle] = useState(piece?.title ?? "");
  const [description, setDescription] = useState(piece?.description ?? "");
  const [images, setImages] = useState<string[]>(piece?.images ?? []);
  const [ratio, setRatio] = useState<number>(Number(piece?.ratio) || 1);
  const [uploading, setUploading] = useState(0);
  const [price, setPrice] = useState(str(piece?.price));
  const [compareAt, setCompareAt] = useState(str(piece?.compare_at_price));
  const [currency, setCurrency] = useState(piece?.currency ?? "USD");
  const [mediumId, setMediumId] = useState(piece?.medium_id ?? mediums[0]?.id ?? "");
  const [specialties, setSpecialties] = useState<string[]>([]);
  const [formatId, setFormatId] = useState(piece?.format_id ?? "format:original");
  const [collection, setCollection] = useState(piece?.collection ?? "");
  const [tags, setTags] = useState<string[]>(piece?.tags ?? []);
  const [tagDraft, setTagDraft] = useState("");
  const [madeToOrder, setMadeToOrder] = useState(piece ? piece.quantity === null : false);
  const [quantity, setQuantity] = useState(str(piece?.quantity ?? 1));
  const [edition, setEdition] = useState(str(piece?.edition_size));
  const [sku, setSku] = useState(piece?.sku ?? "");
  const [size, setSize] = useState(piece?.size ?? "");
  const [year, setYear] = useState(str(piece?.year));
  const [width, setWidth] = useState(str(piece?.width_cm));
  const [height, setHeight] = useState(str(piece?.height_cm));
  const [depth, setDepth] = useState(str(piece?.depth_cm));
  const [weight, setWeight] = useState(str(piece?.weight_kg));
  const [shipsFrom, setShipsFrom] = useState(piece?.ships_from || city);
  const [condition, setCondition] = useState<string>(piece?.condition ?? "");
  const [signedWhere, setSignedWhere] = useState(piece?.signed_where ?? "");
  const [framed, setFramed] = useState(triToValue(piece?.framed));
  const [readyToHang, setReadyToHang] = useState(triToValue(piece?.ready_to_hang));
  const [certificate, setCertificate] = useState(piece?.certificate ?? false);
  const [status, setStatus] = useState<string>(piece?.status ?? "draft");
  const [published, setPublished] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // Existing specialties for this piece.
  useEffect(() => {
    if (!piece) return;
    void supabase.from("piece_specialties").select("specialty_id").eq("piece_id", piece.id)
      .then(({ data }) => setSpecialties((data ?? []).map((r) => r.specialty_id)));
  }, [piece]);

  async function addImages(files: FileList | null) {
    const list = Array.from(files ?? []);
    if (!list.length) return;
    setUploading((n) => n + list.length);
    let first = images.length === 0;
    for (const file of list) {
      try {
        const [url, r] = await Promise.all([compressImage(file).then((small) => uploadImage("piece-images", owner, small, t.account.uploadError)), imageRatio(file)]);
        if (first) { setRatio(r); first = false; }
        setImages((xs) => [...xs, url]);
      } catch (err) { toast.error(err instanceof Error ? err.message : c.error); }
      finally { setUploading((n) => n - 1); }
    }
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const amount = Number(price);
    if (!title.trim() || !mediumId || price.trim() === "" || !Number.isFinite(amount) || amount < 0) { toast.error(c.required); return; }
    if (status === "available" && !ready) { toast.error(m.checklist.missing); return; }
    setBusy(true);
    try {
      const coverRatio = images[0] && images[0] !== piece?.images[0] ? await urlRatio(images[0]) : ratio;
      const row: PieceInsert = {
        artist: owner, title: title.trim(), description: description.trim(), images, ratio: coverRatio || 1,
        price: amount, compare_at_price: num(compareAt), currency,
        medium_id: mediumId, medium: mediums.find((m) => m.id === mediumId)?.label_en ?? "", format_id: formatId,
        collection: collection.trim(), tags,
        quantity: madeToOrder ? null : Math.max(0, Math.floor(Number(quantity) || 0)),
        edition_size: formatId === "format:limited-edition" ? num(edition) : null,
        sku: sku.trim(), size: size.trim(), year: num(year),
        width_cm: num(width), height_cm: num(height), depth_cm: num(depth), weight_kg: num(weight),
        ships_from: shipsFrom.trim(), city: shipsFrom.trim() || city, status,
        condition, signed_where: signedWhere.trim(), framed: valueToTri(framed), ready_to_hang: valueToTri(readyToHang), certificate,
      };
      const result = piece
        ? await supabase.from("pieces").update(row).eq("id", piece.id).select("id").single()
        : await supabase.from("pieces").insert(row).select("id").single();
      if (result.error) throw result.error;
      const { error } = await supabase.rpc("save_piece_specialties", { target_piece: result.data.id, specialty_ids: specialties });
      if (error) throw error;
      await refreshStudio(qc);
      toast.success(c.saved);
      // First time it goes live: open the share sheet (WhatsApp first) instead of closing.
      if (status === "available" && piece?.status !== "available") setPublished(result.data.id);
      else onClose();
    } catch { toast.error(c.error); } finally { setBusy(false); }
  }

  async function remove() {
    if (!piece || !window.confirm(c.deleteConfirm)) return;
    const { error } = await supabase.from("pieces").delete().eq("id", piece.id);
    if (error) { toast.error(c.error); return; }
    await refreshStudio(qc);
    onClose();
  }

  const formats = activeEntries(state.taxonomy, "format").map((x) => ({ value: x.id, label: label(x, lang) }));
  const specOptions = activeEntries(state.taxonomy, "specialty", mediumId);
  const isDigital = formatId === "format:digital-download";
  const checklist = listingChecklist({ images, title, price, size, width, height, shipsFrom, isDigital });
  const ready = readyToPublish(checklist);
  const payout = payoutPreview(price, plan);
  const locale = lang === "es" ? "es-HN" : "en-US";
  const fileInput = (capture: boolean) => (
    <input type="file" accept="image/*" multiple={!capture} {...(capture ? { capture: "environment" as const } : {})} className="sr-only"
      onChange={(e) => { void addImages(e.target.files); e.target.value = ""; }} />
  );

  if (published) {
    const url = typeof window === "undefined" ? `/a/${handle}/p/${published}` : `${window.location.origin}/a/${handle}/p/${published}`;
    return <ShareSheet open onClose={onClose} text={m.share.text(title.trim(), profile?.display_name ?? handle)} url={url} image={images[0]} />;
  }

  // A new piece starts with one photo; the rest of the form appears once it is chosen.
  if (!piece && images.length === 0 && uploading === 0) {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <QButton onClick={onClose} className="btn-ghost !py-2"><ArrowLeft />{c.cancel}</QButton>
          <h2 className="text-2xl">{p.newTitle}</h2>
        </div>
        <section className="flex flex-col items-center rounded-2xl border-2 border-dashed border-line bg-card px-5 py-12 text-center">
          <ImagePlus aria-hidden className="size-10 text-stone" />
          <h3 className="mt-4 text-2xl">{m.start.title}</h3>
          <p className="mt-2 max-w-sm text-stone">{m.start.body}</p>
          <div className="mt-6 flex w-full max-w-xs flex-col gap-3">
            <label className="btn btn-primary w-full cursor-pointer gap-2"><Camera aria-hidden className="size-5" />{m.start.camera}{fileInput(true)}</label>
            <label className="btn btn-ghost w-full cursor-pointer gap-2"><ImagePlus aria-hidden className="size-5" />{m.start.gallery}{fileInput(false)}</label>
          </div>
        </section>
      </div>
    );
  }

  return (
    <form onSubmit={save} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <QButton onClick={onClose} className="btn-ghost !py-2"><ArrowLeft />{c.cancel}</QButton>
        <h2 className="text-2xl">{piece ? p.editTitle : p.newTitle}</h2>
      </div>

      <Panel title={p.images} hint={p.imagesHint}>
        {(uploading > 0 || images.length > 0) && (
          <p className="text-sm text-stone" aria-live="polite">{uploading > 0 ? m.start.uploading(uploading) : m.start.detected(m.start.shapes[shapeOf(ratio)])}</p>
        )}
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {images.map((url, i) => (
            <li key={url} className="rounded-xl border border-line bg-wall p-2">
              <img src={url} alt="" className="aspect-square w-full rounded-lg object-contain" />
              <div className="mt-2 flex items-center justify-between gap-1">
                {i === 0 ? <span className="label inline-flex items-center gap-1 text-deep-tomato"><Star aria-hidden className="size-3" />{p.cover}</span>
                  : <QButton aria-label={p.makeCover} title={p.makeCover} onClick={() => setImages((xs) => move(xs, i, 0))} className="!h-9 !w-9 !p-0"><Star /></QButton>}
                <span className="flex">
                  <QButton aria-label={c.moveUp} title={c.moveUp} disabled={i === 0} onClick={() => setImages((xs) => move(xs, i, i - 1))} className="!h-9 !w-9 !p-0"><ArrowLeft /></QButton>
                  <QButton aria-label={c.moveDown} title={c.moveDown} disabled={i === images.length - 1} onClick={() => setImages((xs) => move(xs, i, i + 1))} className="!h-9 !w-9 !p-0"><ArrowRight /></QButton>
                  <QButton aria-label={p.removeImage} title={p.removeImage} onClick={() => setImages((xs) => xs.filter((x) => x !== url))} className="!h-9 !w-9 !p-0 text-deep-tomato"><Trash2 /></QButton>
                </span>
              </div>
            </li>
          ))}
          <li>
            <label className={cn("flex aspect-square cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-line text-stone hover:border-ink hover:text-ink", uploading > 0 && "opacity-60")}>
              <ImagePlus aria-hidden className="size-7" />
              <span className="text-sm">{uploading > 0 ? c.saving : p.addImages}</span>
              {fileInput(false)}
            </label>
          </li>
        </ul>
      </Panel>

      <Panel title={p.basics}>
        <TextField label={p.title} value={title} onChange={setTitle} required maxLength={120} />
        <AreaField label={p.description} hint={p.descriptionHint} value={description} onChange={setDescription} rows={5} maxLength={3000} />
      </Panel>

      <Panel title={p.pricing}>
        <div className="grid gap-4 sm:grid-cols-3">
          <TextField label={p.price} type="number" min={0} step="0.01" value={price} onChange={setPrice} required />
          <TextField label={p.compareAt} hint={p.compareAtHint} type="number" min={0} step="0.01" value={compareAt} onChange={setCompareAt} />
          <SelectField label={p.currency} value={currency} onChange={setCurrency} options={currencies.map((x) => ({ value: x, label: x }))} />
        </div>
        {payout && (
          <div className="rounded-xl bg-wall px-4 py-3" aria-live="polite">
            <p className="font-medium">{m.payout.line(money(payout.price, currency, locale), money(payout.fee, currency, locale), money(payout.receive, currency, locale))}</p>
            <p className="mt-1 text-xs text-stone">{m.payout.note(payout.rate)}</p>
          </div>
        )}
      </Panel>

      <Panel title={p.organize}>
        <div className="grid gap-4 sm:grid-cols-2">
          <SelectField label={p.medium} value={mediumId} onChange={(v) => { setMediumId(v); setSpecialties([]); }} options={mediums.map((m) => ({ value: m.id, label: label(m, lang) }))} />
          <SelectField label={p.format} value={formatId} onChange={setFormatId} options={formats} />
        </div>
        {specOptions.length > 0 && (
          <fieldset>
            <legend className="text-sm font-medium">{p.specialties}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {specOptions.map((s) => (
                <QButton key={s.id} aria-pressed={specialties.includes(s.id)} onClick={() => setSpecialties((xs) => (xs.includes(s.id) ? xs.filter((x) => x !== s.id) : [...xs, s.id]))}
                  className={cn("chip", specialties.includes(s.id) && "chip-on")}>{label(s, lang)}</QButton>
              ))}
            </div>
          </fieldset>
        )}
        <Field label={p.collection} hint={p.collectionHint}>
          <input list="studio-collections" value={collection} maxLength={60} onChange={(e) => setCollection(e.target.value)} className={inputClass} />
          <datalist id="studio-collections">{collections.map((x) => <option key={x} value={x} />)}</datalist>
        </Field>
        <Field label={p.tags} hint={p.tagsHint}>
          <div className="mt-1.5 flex flex-wrap items-center gap-2 rounded-xl border border-line bg-wall px-3 py-2 focus-within:border-ink">
            {tags.map((tag) => (
              <span key={tag} className="chip !py-1 !pl-3 !pr-1">#{tag}
                <button type="button" aria-label={p.removeTag(tag)} onClick={() => setTags((xs) => xs.filter((x) => x !== tag))} className="rounded-full p-1 hover:bg-line"><X aria-hidden className="size-3.5" /></button>
              </span>
            ))}
            <input value={tagDraft} onChange={(e) => setTagDraft(e.target.value)} maxLength={30}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === ",") { e.preventDefault(); setTags((xs) => addTag(xs, tagDraft)); setTagDraft(""); } }}
              onBlur={() => { if (tagDraft.trim()) { setTags((xs) => addTag(xs, tagDraft)); setTagDraft(""); } }}
              className="min-w-32 flex-1 bg-transparent py-1.5 focus:outline-none" />
          </div>
        </Field>
      </Panel>

      <Panel title={p.inventory}>
        <div className="flex items-center gap-3"><Toggle label={p.madeToOrder} checked={madeToOrder} onChange={setMadeToOrder} /><span>{p.madeToOrder}</span></div>
        <div className="grid gap-4 sm:grid-cols-3">
          {!madeToOrder && <TextField label={p.quantity} type="number" min={0} step="1" value={quantity} onChange={setQuantity} />}
          {formatId === "format:limited-edition" && <TextField label={p.edition} type="number" min={1} step="1" value={edition} onChange={setEdition} />}
          <TextField label={p.sku} value={sku} onChange={setSku} maxLength={40} />
        </div>
      </Panel>

      <Panel title={p.details}>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label={p.size} hint={p.sizeHint} value={size} onChange={setSize} maxLength={60} />
          <TextField label={p.year} type="number" min={1900} step="1" value={year} onChange={setYear} />
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <TextField label={p.width} type="number" min={0} step="0.1" value={width} onChange={setWidth} />
          <TextField label={p.height} type="number" min={0} step="0.1" value={height} onChange={setHeight} />
          <TextField label={p.depth} type="number" min={0} step="0.1" value={depth} onChange={setDepth} />
          <TextField label={p.weight} type="number" min={0} step="0.01" value={weight} onChange={setWeight} />
        </div>
        <TextField label={p.shipsFrom} value={shipsFrom} onChange={setShipsFrom} maxLength={80} />
      </Panel>

      <Panel title={m.details.title} hint={m.details.hint}>
        <div className="grid gap-4 sm:grid-cols-2">
          <SelectField label={m.details.condition} value={condition} onChange={setCondition} options={pieceConditions.map((x) => ({ value: x, label: m.details.conditions[x] }))} />
          <TextField label={m.details.signed} hint={m.details.signedHint} value={signedWhere} onChange={setSignedWhere} maxLength={80} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {([[m.details.framed, framed, setFramed], [m.details.readyToHang, readyToHang, setReadyToHang]] as const).map(([name, value, set]) => (
            <SelectField key={name} label={name} value={value} onChange={set} options={[{ value: "", label: m.details.unsaid }, { value: "yes", label: m.details.yes }, { value: "no", label: m.details.no }]} />
          ))}
        </div>
        <div className="flex items-center gap-3"><Toggle label={m.details.certificate} checked={certificate} onChange={setCertificate} /><span>{m.details.certificate}</span></div>
      </Panel>

      <Panel title={m.checklist.title}>
        <ul className="space-y-2">
          {checklist.map((item) => (
            <li key={item.key} className="flex items-center gap-3">
              {item.ok ? <Check aria-hidden className="size-5 shrink-0 text-ink" /> : <Circle aria-hidden className="size-5 shrink-0 text-stone" />}
              <span className={cn(!item.ok && "text-stone")}>{m.checklist.items[item.key]}</span>
              {!item.ok && item.required && <span className="label ml-auto rounded-full border border-deep-tomato px-2 py-0.5 text-deep-tomato">{m.checklist.required}</span>}
            </li>
          ))}
        </ul>
        {!ready && <p className="text-sm text-stone">{m.checklist.missing}</p>}
      </Panel>

      <Panel title={p.status}>
        <div role="radiogroup" aria-label={p.status} className="grid gap-2 sm:grid-cols-2">
          {pieceStatuses.map((s) => (
            <button key={s} type="button" role="radio" aria-checked={status === s} onClick={() => setStatus(s)}
              className={cn("rounded-xl border px-4 py-3 text-left", status === s ? "border-ink bg-ink text-wall" : "border-line bg-wall hover:border-ink")}>
              <span className="font-medium">{c.shop.statuses[s]}</span>
              <span className={cn("block text-sm", status === s ? "opacity-80" : "text-stone")}>{c.shop.statusHelp[s]}</span>
            </button>
          ))}
        </div>
      </Panel>

      <div className="sticky bottom-[max(0.5rem,env(safe-area-inset-bottom))] z-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-card/95 p-3 backdrop-blur">
        <span className="flex items-center gap-2">
          {piece && <QButton onClick={() => void remove()} className="btn-ghost !py-2 text-deep-tomato"><Trash2 />{c.delete}</QButton>}
          {piece && (piece.status === "available" || piece.status === "sold") && <Link to="/a/$handle/p/$id" params={{ handle, id: piece.id }} className="link text-sm">{p.viewInRoom}</Link>}
        </span>
        <SaveButton busy={busy || uploading > 0} />
      </div>
    </form>
  );
}
