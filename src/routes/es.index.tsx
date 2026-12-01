import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/pages/HomePage";
import { galleryQuery } from "@/lib/gallery";
import { homeHead } from "@/i18n/seo";
import { useT } from "@/i18n";

export const Route = createFileRoute("/es/")({
  staticData: { sitemap: true },
  loader: ({ context }) => context.queryClient.ensureQueryData(galleryQuery),
  errorComponent: ({ error }) => <p role="alert">{error instanceof Error ? error.message : String(error)}</p>,
  notFoundComponent: Empty,
  head: () => homeHead("es"),
  component: HomePage,
});

function Empty() { return <p>{useT().account.empty}</p>; }