import { useSuspenseQuery } from "@tanstack/react-query";
import { QButton } from "@/components/q/QButton";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Page, SampleBadge } from "@/components/q/Shell";
import {MediaTile} from "@/components/q/MediaTile";
import {useTaxonomy} from "@/components/q/TaxonomyProvider";
import {isForSale,label} from "@/data/taxonomy";
import { Art } from "@/components/q/Art";
import { PieceCard } from "@/components/q/Cards";
import { galleryQuery, type Artist, type Piece } from "@/lib/gallery";
import { useFormat, useT } from "@/i18n";
import { FavoriteButton, FollowButton } from '@/components/q/SocialActions';
import { usePagesCopy } from '@/i18n/pages';
import { ArrowRight, ShieldCheck, Truck } from 'lucide-react';
import { ShareButton } from '@/components/q/ShareSheet';
import { WallPreview } from '@/components/q/WallPreview';
import { pieceDimensions } from '@/lib/marketplace';
import { asRoomLinks } from '@/lib/links';
import { useMarketplaceCopy } from '@/i18n/marketplace';
import { useMessagesCopy } from '@/i18n/messages';
import { localePath } from "@/lib/locale";

/** Condition fields only exist on Cloud pieces; sample pieces leave them out. */
type Details = Partial<{ year: number | null; width_cm: number | null; height_cm: number | null; condition: string; signed_where: string; framed: boolean | null; ready_to_hang: boolean | null; certificate: boolean }>;

export function PiecePage({ p, a }: { p: Piece; a: Artist }) {
  const {state,lang,c}=useTaxonomy();
  const t = useT(); const f = useFormat();
  useSuspenseQuery(galleryQuery);
  const { data } = useSuspenseQuery(galleryQuery);
  const roomTo = lang === "es" ? "/es/a/$handle" : "/a/$handle";
  const pc = usePagesCopy().piece;
  const m = useMarketplaceCopy();
  const mc = useMessagesCopy();
  const [onWall, setOnWall] = useState(false);
  const contactVisible = !a.visible_sections || a.visible_sections.includes("contact");
  const firstRoomLink = asRoomLinks(a.links)[0]?.url ?? null;
  const d = p as typeof p & Details;
  const dims = pieceDimensions(d);
  const forSale = isForSale(p);
  const isDigital = p.format_id === "format:digital-download";
  const place = p.city === "Online" ? "Tegucigalpa, Honduras" : `${f.city(p.city)}, Honduras`;
  const priceLabel = forSale ? f.price(p.price) : p.format_id === "format:digital-download" ? c.coming : c.showcase;
  const shareUrl = typeof window === "undefined" ? `/a/${a.handle}/p/${p.id}` : window.location.href;
  const shareText = m.share.text(p.title, a.name);
  const yesNo = (v: boolean | null | undefined) => (v === true ? m.piece.yes : v === false ? m.piece.no : null);
  const details: [string, string | null | undefined][] = [
    [t.piece.medium, f.medium(p.medium)],
    [t.piece.size, p.size],
    [m.piece.year, d.year ? String(d.year) : null],
    [m.piece.condition, d.condition ? m.details.conditions[d.condition as keyof typeof m.details.conditions] : null],
    [m.piece.signed, d.signed_where ? d.signed_where : null],
    [m.piece.framed, yesNo(d.framed)],
    [m.piece.readyToHang, yesNo(d.ready_to_hang)],
    [m.piece.certificate, d.certificate ? m.piece.included : null],
  ];
  const specialties = state.artist_specialties.filter(s=>s.artist_id===a.id).map(s=>state.taxonomy.find(t=>t.id===s.specialty_id)).flatMap(t=>t&&t.status==='active'?[label(t,lang)]:[]).slice(0,3);
  return (
    <Page>
      <div className="mx-auto grid max-w-6xl gap-10 px-5 pt-8 lg:grid-cols-[3fr_2fr]">
        <div className={`room-${a.room} rounded-2xl bg-room p-6 text-room-fg sm:p-12`}>
          <div className="flex items-center justify-center">
            {onWall && dims
              ? <WallPreview dims={dims} src={p.images[0]} tone={p.tone} title={p.title} />
              : <div className="w-full" style={{ maxWidth: `${Math.min(100, p.ratio * 70)}%` }}><MediaTile p={p}/></div>}
          </div>
          {dims && p.media_type === "image" && (
            <div className="mt-4 flex justify-center">
              <QButton aria-pressed={onWall} onClick={() => setOnWall((v) => !v)} className="chip bg-card text-ink">{onWall ? m.piece.seeArt : m.piece.seeOnWall}</QButton>
            </div>
          )}
        </div>
        <div>
          {p.sample && <SampleBadge />}
          <Link to={roomTo} params={{ handle: a.handle }} className="link mt-4 block text-sm">{a.name}</Link>
          <div className="mt-1 flex items-start justify-between gap-3"><h1 className="text-3xl sm:text-4xl">{p.title}</h1><span className="flex shrink-0 gap-2"><ShareButton text={shareText} url={shareUrl} image={p.images[0]} /><FavoriteButton piece={p.id}/></span></div>
          {/* Confidence block: price, shipping and Protection before any button. */}
          <p className="mt-3 text-2xl font-medium">{priceLabel}</p>
          <p className="mt-2 text-sm">{state.taxonomy.filter(t=>t.id===p.format_id).map(t=>label(t,lang))}{p.edition?` · ${c.edition}: ${p.edition}`:""}</p>
          <p className="mt-2 text-sm">{state.piece_styles.filter(s=>s.piece_id===p.id).map(s=>state.taxonomy.find(t=>t.id===s.style_id)).filter(t=>t?.status==="active").map(t=>t?<span key={t.id} className="mr-2">{label(t,lang)}</span>:null)}</p>
          {forSale && (
            <ul className="mt-4 space-y-3 rounded-2xl border border-line bg-card p-4 text-sm">
              <li className="flex gap-3"><Truck aria-hidden className="mt-0.5 size-5 shrink-0" /><span>{isDigital ? m.piece.digital : <>{m.piece.shipsFrom(place)}<span className="block text-stone">{m.piece.shippingZone}</span></>}</span></li>
              <li className="flex gap-3"><ShieldCheck aria-hidden className="mt-0.5 size-5 shrink-0" /><span><span className="font-medium">{m.piece.protection}</span><span className="block text-stone">{m.piece.protectionMore}</span></span></li>
            </ul>
          )}
          {forSale && (
            <div className="mt-4 hidden sm:block">
              {contactVisible ? (
                <Link to={roomTo} params={{ handle: a.handle }} search={{ piece: p.id }} hash="contact" className="btn btn-primary w-full">
                  {mc.askAboutPiece}
                </Link>
              ) : firstRoomLink ? (
                <a href={firstRoomLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full">
                  {mc.askAboutPiece}
                </a>
              ) : null}
              <p className="mt-2 text-center text-xs text-stone">{mc.checkoutSoon}</p>
            </div>
          )}
          <dl className="mt-6 divide-y divide-line border-y border-line text-sm">
            {details.filter((x): x is [string, string] => !!x[1]).map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-3"><dt className="label text-stone">{k}</dt><dd className="text-right">{v}</dd></div>
            ))}
          </dl>
          {forSale && !isDigital && <p className="mt-4 text-sm text-stone">{t.piece.shipping}</p>}
        </div>
      </div>
      <section aria-labelledby="about-artist" className={`room-${a.room} mx-auto mt-16 max-w-6xl px-5`}>
        <div className="grid items-center gap-6 rounded-3xl bg-room p-6 text-room-fg sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-10 sm:p-10">
          <Link to={roomTo} params={{ handle: a.handle }} className="block w-28 rotate-[-1.5deg] rounded-2xl bg-paper p-2 shadow-[0_20px_36px_-26px_rgba(31,27,22,0.6)] transition-transform hover:rotate-0 sm:w-40" tabIndex={-1} aria-hidden>
            <Art src={a.photo ?? undefined} ratio={4 / 5} tone="cream" shape={2} title={t.room.portrait(a.name)} className="rounded-xl" />
          </Link>
          <div className="min-w-0">
            <p id="about-artist" className="label opacity-70">{pc.aboutArtist}</p>
            <h2 className="mt-2 text-3xl sm:text-4xl">{a.name}</h2>
            <p className="mt-1 text-sm opacity-75">{[f.city(a.city), ...specialties].filter(Boolean).join(" · ")}</p>
            {(a.bio || a.tagline) && <p className="mt-4 line-clamp-4 max-w-2xl text-lg leading-relaxed opacity-90">{a.bio || a.tagline}</p>}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link to={roomTo} params={{ handle: a.handle }} className="btn btn-primary group !h-11 !py-0">{pc.visitRoom(a.name.split(" ")[0] ?? a.name)}<ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" /></Link>
              <FollowButton artist={a.handle} className="btn-ghost !h-11 !px-5 !py-0 !text-[0.95rem]" />
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto mt-16 max-w-6xl px-5">
        <h2 className="mb-5 text-2xl">{t.piece.more}</h2>
        <div className="grid grid-cols-1 items-start gap-8 sm:grid-cols-4 sm:gap-4">{data.pieces.filter(p => p.artist === a.handle).filter((x) => x.id !== p.id).map((x) => <PieceCard key={x.id} p={x} showArtist={false} />)}</div>
      </section>
      {/* Phone: price and the main action stay in reach of the thumb. */}
      {forSale && (
        <>
          <div aria-hidden className="h-20 sm:hidden" />
          <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-wall/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur sm:hidden">
            <div className="mx-auto flex max-w-6xl items-center gap-3">
              <div className="min-w-0 flex-1"><p className="truncate text-sm">{p.title}</p><p className="font-medium">{priceLabel}</p></div>
              <FavoriteButton piece={p.id}/>
              {contactVisible ? (
                <Link to={roomTo} params={{ handle: a.handle }} search={{ piece: p.id }} hash="contact" className="btn btn-primary !px-5">
                  {mc.askAboutPiece}
                </Link>
              ) : firstRoomLink ? (
                <a href={firstRoomLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary !px-5">
                  {mc.askAboutPiece}
                </a>
              ) : null}
            </div>
          </div>
        </>
      )}
    </Page>
  );
}

function Empty() { return <p>{useT().account.empty}</p>; }
