import { createFileRoute, notFound } from "@tanstack/react-router";
import { EventPage } from "@/components/pages/EventPage";
import { galleryQuery } from "@/lib/gallery";
import { noindexHead } from "@/lib/head";
import { eventHead } from "@/i18n/seo";
import { useT } from "@/i18n";

export const Route = createFileRoute("/es/a/$handle_/e/$id")({
  staticData: { sitemap: true },
  loader: async ({ params, context }) => {
    const data = await context.queryClient.ensureQueryData(galleryQuery);
    const e = data.events.find(x => x.id === params.id && x.artist === params.handle);
    const a = data.artists.find(a => a.handle === params.handle);
    if (!e || !a) throw notFound();
    return { e, a };
  },
  errorComponent: ({ error }) => <p role="alert">{error instanceof Error ? error.message : String(error)}</p>,
  notFoundComponent: Empty,
  head: ({ loaderData: d }) =>
    d ? eventHead(d.e, d.a, "es") : noindexHead("Evento no encontrado", "Este evento no está disponible en quadreria."),
  component: EsEventRoute,
});

function EsEventRoute() {
  const { e, a } = Route.useLoaderData();
  return <EventPage e={e} a={a} />;
}

function Empty() { return <p>{useT().account.empty}</p>; }