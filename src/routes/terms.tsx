import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/q/LegalPage";
import { legalHead } from "@/i18n/seo";

export const Route = createFileRoute("/terms")({
  staticData: { sitemap: true },
  head: () => legalHead("terms", "en"),
  component: TermsPage,
});

function TermsPage() {
  return <LegalPage docKey="terms" lang="en" />;
}