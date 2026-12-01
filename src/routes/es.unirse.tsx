import { createFileRoute } from "@tanstack/react-router";
import { JoinPage } from "@/components/pages/JoinPage";
import { joinHead } from "@/i18n/seo";

export const Route = createFileRoute("/es/unirse")({
  staticData: { sitemap: true },
  validateSearch: (s: Record<string, unknown>): { role?: "artist" | "collector" } =>
    s["role"] === "artist" || s["role"] === "collector" ? { role: s["role"] } : {},
  head: () => joinHead("es"),
  component: EsJoinRoute,
});

function EsJoinRoute() {
  const { role } = Route.useSearch();
  return <JoinPage chosenRole={role} />;
}