import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { Page } from "@/components/q/Shell";
import { HeroVideo } from "@/components/q/HeroVideo";
import { JoinCard } from "@/components/q/JoinCard";
import { Art } from "@/components/q/Art";
import { Faq } from "@/components/q/Faq";
import { useTaxonomy } from "@/components/q/TaxonomyProvider";
import { useT } from "@/i18n";
import { usePagesCopy } from "@/i18n/pages";
import { localePath } from "@/lib/locale";

/** Founder portrait. Put the photo in public/about/ and set the path here; until then a monogram shows. */
const founderPhoto: string | null = null;

export function AboutPage() {
  const { lang } = useTaxonomy();
  const t = useT();
  const a = t.about;
  const p = usePagesCopy().about;
  const joinTo = localePath("/join", lang);
  const exampleTo = localePath("/example-room", lang);
  const cards = [
    { title: a.forArtistsTitle, body: a.forArtists, cta: p.artistsCta, role: "artist" as const, cls: "btn-artist" },
    { title: a.forCollectorsTitle, body: a.forCollectors, cta: p.collectorsCta, role: "collector" as const, cls: "btn-collector" },
  ];
  return (
    <Page>
      <HeroVideo label="quadreria" heading={false} variant="embroidery" />
      <div className="editorial-page mx-auto max-w-6xl px-5">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
          <header>
            <p className="label editorial-kicker">{a.title}</p>
            <h1 className="font-display page-heading">{t.tagline}</h1>
            <div className="molding mt-6 max-w-md" aria-hidden />
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-stone">{a.body.map((x) => <p key={x}>{x}</p>)}</div>
          </header>
          <aside className="reveal rounded-[20px] border border-line bg-paper p-7">
            <div className="room-blush mb-6 w-24 rotate-[-2deg] rounded-xl bg-room p-2">
              {founderPhoto ? <img src={founderPhoto} alt={p.founderPhoto} className="aspect-[4/5] w-full rounded-lg object-cover" /> : <div aria-hidden className="font-display flex aspect-[4/5] items-center justify-center rounded-lg bg-tomato text-5xl text-ink">L</div>}
            </div>
            <h2 className="text-2xl">{p.founderTitle}</h2>
            <p className="mt-3 leading-relaxed text-stone">{p.founderBody[0]}</p>
            <a href="#founder" className="link mt-5 inline-flex min-h-11 items-center gap-2">{p.founderLink}<ArrowRight aria-hidden className="size-4" /></a>
          </aside>
        </div>

        <section className="editorial-section grid gap-10 lg:grid-cols-2 lg:gap-x-16 lg:gap-y-12">
          <div className="reveal">
            <h2 className="section-heading">{a.nameTitle}</h2>
            <p className="mt-4 text-lg leading-relaxed text-stone">{a.name}</p>
          </div>
          <div className="reveal">
            <h2 className="section-heading">{a.whyTitle}</h2>
            <div className="mt-4 space-y-5 text-lg leading-relaxed text-stone">{a.why.map((x) => <p key={x}>{x}</p>)}</div>
          </div>
          <blockquote className="editorial-quote reveal self-center">{p.pullQuote}</blockquote>
          <div className="reveal">
            <p className="font-display text-2xl">{a.founders}</p>
            <p className="mt-4 text-lg leading-relaxed text-stone">{a.where}</p>
          </div>
        </section>

        <section className="editorial-section grid gap-6 md:grid-cols-2">
          {cards.map((x) => (
            <div key={x.role} className={`reveal flex flex-col rounded-[20px] bg-room p-7 ${x.role === "artist" ? "room-blush" : "room-butter"}`}>
              <h2 className="section-heading">{x.title}</h2>
              <p className="mb-6 mt-4 leading-relaxed text-stone">{x.body}</p>
              <Link to={joinTo} search={{ role: x.role }} className={`btn group mt-auto self-start ${x.cls}`}>
                {x.cta}<ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          ))}
        </section>

        <section className="reveal editorial-section grid items-center gap-10 rounded-3xl border border-line bg-paper p-6 sm:p-10 lg:grid-cols-2">
          <div>
            <p className="label editorial-kicker">{p.exampleKicker}</p>
            <h2 className="section-heading">{p.exampleTitle}</h2>
            <p className="mt-4 text-lg leading-relaxed text-stone">{p.exampleBody}</p>
            <p className="mt-6 font-medium">{p.exampleListTitle}</p>
            <ul className="mt-3 space-y-2">
              {p.exampleList.map((x) => <li key={x} className="flex gap-3"><Check aria-hidden className="mt-0.5 size-5 shrink-0 text-deep-tomato" /><span>{x}</span></li>)}
            </ul>
            <Link to={exampleTo} className="btn btn-artist group mt-8">{p.exampleCta}<ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" /></Link>
          </div>
          <Link to={exampleTo} aria-label={p.exampleCta} className="room-sage group block rounded-2xl bg-room p-6 sm:p-8">
            <div className="molding opacity-70" aria-hidden />
            <div className="mt-6 grid grid-cols-3 items-end gap-4">
              {([[0.8, "butter", 0, "-1.5deg"], [1.25, "blush", 2, "1deg"], [1, "sky", 3, "-0.5deg"]] as const).map(([ratio, tone, shape, tilt]) => (
                <div key={tone} className="wall-tile rounded-lg bg-card p-2" style={{ ["--tilt" as string]: tilt }}><Art ratio={ratio} tone={tone} shape={shape} /></div>
              ))}
            </div>
            <div className="mt-6 h-2 rounded-full bg-ink/10" aria-hidden />
          </Link>
        </section>

        <section className="reveal editorial-section max-w-3xl">
          <h2 className="mb-5 section-heading">{a.join}</h2>
          <JoinCard />
        </section>

        <section id="founder" className="reveal editorial-section scroll-mt-24 grid items-center gap-8 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-12">
          <div className="room-blush mx-auto w-48 rotate-[-2deg] rounded-2xl bg-room p-3 shadow-sm transition-transform duration-300 hover:rotate-0 sm:w-full">
            {founderPhoto
              ? <img src={founderPhoto} alt={p.founderPhoto} className="aspect-[4/5] w-full rounded-xl object-cover" />
              : <div role="img" aria-label={p.founderPhoto} className="font-display flex aspect-[4/5] w-full items-center justify-center rounded-xl bg-tomato text-7xl text-ink">L</div>}
          </div>
          <div className="max-w-2xl">
            <p className="label editorial-kicker">{p.founderKicker}</p>
            <h2 className="section-heading">{p.founderTitle}</h2>
            <div className="mt-4 space-y-4 text-lg leading-relaxed text-stone">{p.founderBody.map((x) => <p key={x}>{x}</p>)}</div>
          </div>
        </section>

        <Faq title={p.faqTitle} items={p.faq} className="reveal editorial-section max-w-3xl" />
      </div>
    </Page>
  );
}