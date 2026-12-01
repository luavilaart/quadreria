import { createFileRoute } from "@tanstack/react-router";
import { HowItWorksPage } from "@/components/pages/HowItWorksPage";
import { howItWorksHead } from "@/i18n/seo";

export const Route = createFileRoute("/es/como-funciona")({
  staticData: { sitemap: true },
  head: () => howItWorksHead("es"),
  component: HowItWorksPage,
});