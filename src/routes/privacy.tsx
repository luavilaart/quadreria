import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/q/LegalPage";
import { legalHead } from "@/i18n/seo";

export const Route = createFileRoute("/privacy")({
  staticData: { sitemap: true },
  head: () => legalHead("privacy", "en"),
  component: PrivacyPage,
});

function PrivacyPage() {
  return <LegalPage docKey="privacy" lang="en" />;
}