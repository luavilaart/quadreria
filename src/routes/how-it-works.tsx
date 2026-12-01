import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Page } from "@/components/q/Shell";
import { JoinCard } from "@/components/q/JoinCard";
import { Faq } from "@/components/q/Faq";
import { pageHead } from "@/lib/head";
import { langOf } from "@/i18n";
import { faqJsonLd } from "@/i18n/pages";
import { howCopy, useHowCopy, type HowStep } from "@/i18n/how";

export const Route = createFileRoute("/how-it-works")({
  head: ({ match }) => {
    const h = howCopy[langOf(match.context)];
    return {
      ...pageHead(h.metaTitle, h.metaDescription),
      scripts: [{ type: "application/ld+json", children: faqJsonLd(h.faq) }],
    };
  },
  component: HowItWorks,
});

function Steps({ steps, soon, tone }: { steps: HowStep[]; soon: string; tone: string }) {
  return (
    <ol className="mt-8 grid gap-4 sm:grid-cols-2">
      {steps.map((s, i) => (
        <li
          key={s.title}
          className="reveal flex gap-4 rounded-2xl border border-line bg-card p-5 sm:p-6"
        >
          <span
            aria-hidden
            className={`font-display flex size-10 shrink-0 items-center justify-center rounded-full text-lg ${tone}`}
          >
            {i + 1}
          </span>
          <div>
            <h3 className="text-xl">{s.title}</h3>
            <p className="mt-2 leading-relaxed text-stone">{s.body}</p>
            {s.soon && (
              <p className="mt-3 text-sm">
                <span className="label mr-2 inline-block rounded-full border border-current px-2 py-0.5 text-deep-pink">
                  {soon}
                </span>
                <span className="text-stone">{s.soon}</span>
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

function HowItWorks() {
  const h = useHowCopy();
  const sides = [
    {
      id: "artists",
      copy: h.artists,
      role: "artist" as const,
      tone: "bg-pink-strong text-wall",
      kicker: "text-artist-deep",
      cta: "btn-artist",
    },
    {
      id: "collectors",
      copy: h.collectors,
      role: "collector" as const,
      tone: "bg-collector text-ink",
      kicker: "text-collector-deep",
      cta: "btn-collector",
    },
  ];
  return (
    <Page>
      <div className="mx-auto max-w-6xl px-5 pt-12 sm:pt-16">
        <header className="max-w-3xl">
          <p className="label text-deep-pink">{h.kicker}</p>
          <h1 className="font-display mt-4 text-4xl leading-[1.05] sm:text-6xl">{h.title}</h1>
          <div className="molding mt-6 max-w-md" aria-hidden />
          <p className="mt-8 text-lg leading-relaxed text-stone">{h.intro}</p>
          <nav className="mt-8 flex flex-wrap gap-3">
            <a href="#artists" className="btn btn-artist">
              {h.jump.artists}
            </a>
            <a href="#collectors" className="btn btn-collector">
              {h.jump.collectors}
            </a>
          </nav>
        </header>

        {sides.map((side) => (
          <section key={side.id} id={side.id} className="mt-20 scroll-mt-24">
            <p className={`label ${side.kicker}`}>{side.copy.kicker}</p>
            <h2 className="mt-2 text-3xl sm:text-4xl">{side.copy.title}</h2>
            <Steps steps={side.copy.steps} soon={h.soon} tone={side.tone} />
            <Link
              to="/join"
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

        <section className="reveal mt-20 rounded-3xl border border-line bg-paper p-6 sm:p-10">
          <p className="label flex items-center gap-2 text-stone">
            <ShieldCheck aria-hidden className="size-5 text-deep-pink" />
            {h.protection.kicker}
          </p>
          <h2 className="font-display mt-3 text-3xl sm:text-5xl">{h.protection.title}</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-3">
            {h.protection.points.map(([title, body]) => (
              <li key={title}>
                <h3 className="text-xl">{title}</h3>
                <p className="mt-2 leading-relaxed text-stone">{body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm">
            <span className="label mr-2 inline-block rounded-full border border-current px-2 py-0.5 text-deep-pink">
              {h.soon}
            </span>
            <span className="text-stone">{h.protection.soon}</span>
          </p>
        </section>

        <section id="fees" className="reveal mt-20 max-w-2xl scroll-mt-24">
          <h2 className="text-3xl sm:text-4xl">{h.fees.title}</h2>
          <div className="mt-4 space-y-4 text-lg leading-relaxed text-stone">
            {h.fees.body.map((x) => (
              <p key={x}>{x}</p>
            ))}
          </div>
        </section>

        <div id="faq" className="scroll-mt-24"><Faq title={h.faqTitle} items={h.faq} className="reveal mt-20 max-w-3xl" /></div>

        <section className="reveal mt-20 max-w-xl">
          <h2 className="mb-5 text-3xl sm:text-4xl">{h.joinTitle}</h2>
          <JoinCard />
        </section>
      </div>
    </Page>
  );
}
