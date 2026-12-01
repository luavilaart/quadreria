import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/q/LegalPage";
import { legalHead } from "@/i18n/seo";

export const Route = createFileRoute("/es/privacidad")({
  staticData: { sitemap: true },
  head: () => legalHead("privacy", "es"),
  component: EsPrivacyPage,
});

function EsPrivacyPage() {
  return <LegalPage docKey="privacy" lang="es" />;
}