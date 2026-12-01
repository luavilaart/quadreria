import { createFileRoute, notFound } from "@tanstack/react-router";
import { PiecePage } from "@/components/pages/PiecePage";
import { galleryQuery } from "@/lib/gallery";
import { noindexHead } from "@/lib/head";
import { pieceHead } from "@/i18n/seo";
import { useT } from "@/i18n";

export const Route = createFileRoute("/es/a/$handle_/p/$id")({
  staticData: { sitemap: true },
  loader: async ({ params, context }) => {
    const data = await context.queryClient.ensureQueryData(galleryQuery);
    const p = data.pieces.find((x) => x.id === params.id && x.artist === params.handle);
    const a = data.artists.find((x) => x.handle === params.handle);
    if (!p || !a) throw notFound();
    return { p, a };
  },
  errorComponent: ({ error }) => <p role="alert">{error instanceof Error ? error.message : String(error)}</p>,
  notFoundComponent: Empty,
  head: ({ loaderData: d }) =>
    d ? pieceHead(d.p, d.a, "es") : noindexHead("Obra no encontrada", "Esta obra no está disponible en quadreria."),
  component: EsPieceRoute,
});

function EsPieceRoute() {
  const { p, a } = Route.useLoaderData();
  return <PiecePage p={p} a={a} />;
}

function Empty() { return <p>{useT().account.empty}</p>; }