import { Page } from "@/components/q/Shell";
import { TaxonomyBrowse } from "@/components/q/TaxonomyBrowse";
import { useTaxonomy } from "@/components/q/TaxonomyProvider";

import { publicPageCopy } from "@/i18n/seo";

export function DiscoverPage() {
  const { lang } = useTaxonomy();
  const heading = publicPageCopy[lang].discover;
  return (
    <Page>
      <div className="mx-auto max-w-6xl px-5 pt-10">
        <h1 className="page-heading">{heading}</h1>
        <TaxonomyBrowse />
      </div>
    </Page>
  );
}