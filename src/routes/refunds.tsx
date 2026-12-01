import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/q/LegalPage";
import { legalHead } from "@/i18n/seo";

export const Route = createFileRoute("/refunds")({
  staticData: { sitemap: true },
  head: () => legalHead("refunds", "en"),
  component: RefundsPage,
});

function RefundsPage() {
  return <LegalPage docKey="refunds" lang="en" />;
}