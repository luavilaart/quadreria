import { useSuspenseQuery } from "@tanstack/react-query";
import { QButton } from "@/components/q/QButton";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Page, SampleBadge } from "@/components/q/Shell";
import { Art } from "@/components/q/Art";
import { galleryQuery, type Artist, type Event } from "@/lib/gallery";
import { useFormat, useT } from "@/i18n";
import { MapSection } from "@/components/q/MapSection";
import { placeQuery } from "@/lib/maps";
import { useTaxonomy } from "@/components/q/TaxonomyProvider";
import { localePath } from "@/lib/locale";

export function EventPage({ e, a }: { e: Event & { venue_name?: string | null }; a: Artist }) {
  const t = useT(); const f = useFormat();
  const { lang } = useTaxonomy();
  useSuspenseQuery(galleryQuery);
  const full = e.spots === 0;
  const [done, setDone] = useState("");
  async function reserve() {
    setDone(full ? t.account.waitlist : t.account.reserved);
  }

  return (
    <Page>
      <div className="mx-auto max-w-3xl px-5 pt-8">
        <Art src={e.cover_image ?? undefined} ratio={3 / 2} tone={e.tone} shape={0} title={e.title} className="rounded-2xl" />
        <div className="mt-6">{e.sample && <SampleBadge />}</div>
        <p className="label mt-4 text-stone">{f.eventType(e.type)}</p>
        <h1 className="page-heading mt-1">{e.title}</h1>
        <p className="mt-2">{t.event.with} <Link to={lang === "es" ? "/es/a/$handle" : "/a/$handle"} params={{ handle: a.handle }} className="link">{a.name}</Link></p>
        <p className="mt-4 text-lg">{e.blurb}</p>
        <dl className="mt-6 grid gap-3 sm:grid-cols-2">
          <Info k={t.event.when} v={`${f.date(e.date, { weekday: "long", month: "long", day: "numeric" })} · ${e.time}`} />
          <Info k={t.event.where} v={e.city === "Online" ? t.event.onlineWhere : placeQuery([e.venue_name, e.address, e.city])} />
          <Info k={t.event.price} v={f.price(e.price)} />
          <Info k={t.event.spotsLabel} v={full ? t.event.fullOf(e.capacity) : t.event.left(e.spots, e.capacity)} />
        </dl>
        <MapSection venue={e.venue_name ?? null} address={e.address ?? null} city={e.city} className="mt-6" />
        <h2 className="section-heading mt-8">{t.event.bring}</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">{e.bring.map((b) => <li key={b}>{b}</li>)}</ul>
        <div className="mt-8 rounded-2xl border border-line bg-card p-5">
          <h2 className="section-heading">{t.event.refundTitle}</h2>
          <ul className="mt-3 space-y-2 text-sm text-stone">{t.event.refund.map((r) => <li key={r}>— {r}</li>)}</ul>
        </div>
        <QButton disabled={e.price > 0 || !!done} onClick={reserve} className="btn-primary mt-8 w-full">{done || (e.price > 0 ? `${t.event.get} · ${t.account.coming}` : full ? t.event.waitlist : t.event.get)}</QButton>

      </div>
    </Page>
  );
}
const Info = ({ k, v }: { k: string; v: string }) => <div className="rounded-2xl border border-line bg-card p-4"><dt className="label text-stone">{k}</dt><dd className="mt-1">{v}</dd></div>;

function Empty() { return <p>{useT().account.empty}</p>; }
