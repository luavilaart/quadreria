import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/q/LegalPage";
import { legalHead } from "@/i18n/seo";

export const Route = createFileRoute("/es/terminos")({
  staticData: { sitemap: true },
  head: () => legalHead("terms", "es"),
  component: EsTermsPage,
});

function EsTermsPage() {
  return <LegalPage docKey="terms" lang="es" />;
}