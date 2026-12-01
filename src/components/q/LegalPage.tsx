import { Page } from "@/components/q/Shell";
import type { Lang } from "@/i18n";
import { legalCopy, legalInlineCopy, type LegalBlock, type LegalDocKey } from "@/i18n/legal";

export function LegalPage({ docKey, lang }: { docKey: LegalDocKey; lang: Lang }) {
  const doc = legalCopy[lang][docKey];
  const inline = legalInlineCopy[lang];

  return (
    <Page>
      <article className="mx-auto max-w-3xl px-5 pt-12 pb-8 sm:pt-16">
        <header>
          <h1 className="font-display text-4xl leading-tight sm:text-5xl">{doc.title}</h1>
          <p className="mt-3 text-sm text-stone">{doc.updated}</p>
          <div className="mt-8 space-y-4 text-base leading-relaxed text-ink sm:text-lg">
            {doc.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </header>

        <div className="mt-12 space-y-10">
          {doc.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-2xl sm:text-3xl">{section.heading}</h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-ink/90 sm:text-lg">
                {section.blocks.map((block, idx) => (
                  <Block key={idx} block={block} inline={inline} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </article>
    </Page>
  );
}

function Block({ block, inline }: { block: LegalBlock; inline: (typeof legalInlineCopy)["en"] }) {
  if (block.type === "lovableAnalytics") {
    return (
      <>
        <p>
          {inline.analyticsBeforeLink}
          <a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer" className="link">
            {inline.analyticsLinkText}
          </a>
          {inline.analyticsAfterLink}
        </p>
        <p>{inline.analyticsStats}</p>
      </>
    );
  }
  if (block.type === "ul") {
    return (
      <ul className="list-disc space-y-2 pl-6">
        {block.items.map((item, i) => (
          <li key={i}>
            {item.lead ? <strong className="font-medium text-ink">{item.lead} </strong> : null}
            {item.text}
          </li>
        ))}
      </ul>
    );
  }
  return (
    <p>
      {block.lead ? <strong className="font-medium text-ink">{block.lead} </strong> : null}
      {block.text}
    </p>
  );
}