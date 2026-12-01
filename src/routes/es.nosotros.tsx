import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/pages/AboutPage";
import { aboutHead } from "@/i18n/seo";

export const Route = createFileRoute("/es/nosotros")({
  staticData: { sitemap: true },
  head: () => aboutHead("es"),
  component: AboutPage,
});