import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/pages/AboutPage";
import { aboutHead } from "@/i18n/seo";

export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  head: () => aboutHead("en"),
  component: AboutPage,
});
