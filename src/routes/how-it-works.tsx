import { createFileRoute, Link } from "@tanstack/react-router";
import { Page } from "@/components/q/Shell";
import { HeroVideo } from "@/components/q/HeroVideo";
import { HowCard } from "@/components/q/HowCard";
import { JoinCard } from "@/components/q/JoinCard";
import { pageHead } from "@/lib/head";
import { copyFor, langOf, useT } from "@/i18n";

export const Route = createFileRoute("/how-it-works")({
  head: ({ match }) => {
    const t = copyFor(langOf(match.context));
    return pageHead(t.home.how, t.home.howMeta);
  },
  component: HowItWorks,
});

function HowItWorks() {
  const t = useT();
  return (
    <Page>
      <HeroVideo label="quadreria" heading={false} video="about" />
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-12 sm:pt-16">
        <header className="max-w-4xl">
          <h1 className="font-display text-5xl leading-[1.02] sm:text-6xl">{t.home.how}</h1>
          <div className="molding mt-6 max-w-md" aria-hidden />
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-stone">{t.home.intro}</p>
        </header>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          <HowCard title={t.home.forArtists} steps={t.home.artistSteps}>
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/join" search={{ role: "artist" }} className="btn btn-ghost">
                {t.home.openRoom}
              </Link>
              <Link to="/example-room" className="link">
                {t.preview.seeExample}
              </Link>
            </div>
          </HowCard>
          <HowCard title={t.home.forCollectors} steps={t.home.collectorSteps}>
            <Link to="/discover" className="btn btn-primary">
              {t.home.findArt}
            </Link>
          </HowCard>
        </div>

        <section className="reveal mt-20 max-w-xl">
          <h2 className="mb-5 text-3xl sm:text-4xl">{t.about.join}</h2>
          <JoinCard />
        </section>
      </div>
    </Page>
  );
}
