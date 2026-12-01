import { createFileRoute } from "@tanstack/react-router";
import { HowItWorksPage } from "@/components/pages/HowItWorksPage";
import { howItWorksHead } from "@/i18n/seo";

export const Route = createFileRoute("/how-it-works")({
  staticData: { sitemap: true },
  head: () => howItWorksHead("en"),
  component: HowItWorksPage,
});
