import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/q/LegalPage";
import { legalHead } from "@/i18n/seo";

export const Route = createFileRoute("/es/reembolsos")({
  staticData: { sitemap: true },
  head: () => legalHead("refunds", "es"),
  component: EsRefundsPage,
});

function EsRefundsPage() {
  return <LegalPage docKey="refunds" lang="es" />;
}