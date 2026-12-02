import { Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Page } from "@/components/q/Shell";
import { HeroVideo } from "@/components/q/HeroVideo";
import { JoinCard } from "@/components/q/JoinCard";
import { Faq } from "@/components/q/Faq";
import { useTaxonomy } from "@/components/q/TaxonomyProvider";
import { useHowCopy, type HowStep } from "@/i18n/how";
import { publicPageCopy } from "@/i18n/seo";
import { localePath } from "@/lib/locale";

function Steps({ steps, tone }: { steps: HowStep[]; tone: string }) {
  return (
    <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {steps.map((s, i) => (
        <li
          key={s.title}
          className="reveal flex h-full flex-col gap-4 rounded-[20px] border border-line bg-paper p-6"
        >
          <span
            aria-hidden
            className={`font-display block text-[40px] leading-none ${tone}`}
          >
            {i + 1}
          </span>
          <div>
            <h3 className="text-xl">{s.title}</h3>
            <p className="mt-2 leading-relaxed text-stone">{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function HowItWorksPage() {
  const { lang } = useTaxonomy();
  const h = useHowCopy();
  const joinTo = localePath("/join", lang);
  const sides = [
    {
      id: "artists",
      copy: h.artists,
      role: "artist" as const,
      tone: "text-pink-strong",
      cta: "btn-artist",
    },
    {
      id: "collectors",
      copy: h.collectors,
      role: "collector" as const,
      tone: "text-deep-tomato",
      cta: "btn-collector",
    },
  ];
  return (
    <Page>
      <HeroVideo label="quadreria" heading={false} variant="embroidery" />
      <div className="editorial-page mx-auto max-w-6xl px-5">
        <header className="max-w-3xl">
          <p className="label editorial-kicker">{h.kicker}</p>
          <h1 className="font-display page-heading">{h.title}</h1>
          <div className="molding mt-6 max-w-md" aria-hidden />
          <p className="mt-8 text-lg leading-relaxed text-stone">{h.intro}</p>
          <nav
            aria-label={publicPageCopy[lang].onThisPage}
            className="cta-pair-container mt-8"
          >
            <div className="cta-pair flex flex-wrap gap-3"><a href="#artists" className="btn btn-artist">
              {h.jump.artists}
            </a>
            <a href="#collectors" className="btn btn-collector">
              {h.jump.collectors}
            </a></div>
          </nav>
        </header>

        {sides.map((side) => (
          <section key={side.id} id={side.id} className="editorial-section scroll-mt-24">
            <p className="label editorial-kicker">{side.copy.kicker}</p>
            <h2 className="section-heading">{side.copy.title}</h2>
            <p className="mt-5 max-w-3xl text-stone">{side.copy.buildNote}</p>
            <Steps steps={side.copy.steps} tone={side.tone} />
            <Link
              to={joinTo}
              search={{ role: side.role }}
              className={`group mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 font-medium transition-colors ${side.cta}`}
            >
              {side.copy.cta}
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-1"
              />
            </Link>
          </section>
        ))}

        <section className="reveal editorial-section rounded-3xl border border-line bg-paper p-6 sm:p-10">
          <p className="label editorial-kicker flex items-center gap-2">
            <ShieldCheck aria-hidden className="size-5 text-deep-tomato" />
            {h.protection.kicker}
          </p>
          <h2 className="font-display section-heading">{h.protection.title}</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-3">
            {h.protection.points.map(([title, body]) => (
              <li key={title}>
                <h3 className="text-xl">{title}</h3>
                <p className="mt-2 leading-relaxed text-stone">{body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm">
            <span className="label mr-2 inline-block rounded-full border border-current px-2 py-0.5 text-deep-tomato">
              {h.soon}
            </span>
            <span className="text-stone">{h.protection.soon}</span>
          </p>
        </section>

        <section id="fees" className="reveal editorial-section scroll-mt-24">
          <h2 className="section-heading">{h.fees.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-stone">{h.fees.body[0]}</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {h.fees.plans.map((plan) => <div key={plan.name} className="rounded-[20px] border border-line bg-paper p-7">
              <h3 className="text-2xl">{plan.name}</h3>
              <p className="font-display mt-6 text-5xl leading-none">{plan.rate}</p>
              <p className="mt-2 text-stone">{h.fees.perSale}</p>
            </div>)}
          </div>
          <p className="mt-6 text-lg leading-relaxed text-stone">{h.fees.processing}</p>
        </section>

        <div id="faq" className="scroll-mt-24">
          <Faq title={h.faqTitle} items={h.faq} className="reveal editorial-section max-w-3xl" />
        </div>

        <section className="reveal editorial-section max-w-3xl">
          <h2 className="mb-5 section-heading">{h.joinTitle}</h2>
          <JoinCard />
        </section>
      </div>
    </Page>
  );
}