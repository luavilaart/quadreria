import { createFileRoute } from "@tanstack/react-router";
import { EventsPage } from "@/components/pages/EventsPage";
import { galleryQuery } from "@/lib/gallery";
import { eventsHead } from "@/i18n/seo";
import { useT } from "@/i18n";

export const Route = createFileRoute("/es/eventos")({
  staticData: { sitemap: true },
  loader: ({ context }) => context.queryClient.ensureQueryData(galleryQuery),
  errorComponent: ({ error }) => <p role="alert">{error instanceof Error ? error.message : String(error)}</p>,
  notFoundComponent: Empty,
  head: () => eventsHead("es"),
  component: EventsPage,
});

function Empty() { return <p>{useT().account.empty}</p>; }