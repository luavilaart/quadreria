import { createFileRoute, notFound, stripSearchParams } from "@tanstack/react-router";
import { RoomPage } from "@/components/pages/RoomPage";
import { galleryQuery } from "@/lib/gallery";
import { shopSearchDefaults, shopSearchValidator } from "@/lib/shop";
import { noindexHead } from "@/lib/head";
import { roomHead } from "@/i18n/seo";
import { useT } from "@/i18n";

export const Route = createFileRoute("/es/a/$handle")({
  staticData: { sitemap: true },
  validateSearch: shopSearchValidator,
  search: {
    middlewares: [stripSearchParams(shopSearchDefaults)],
  },
  loader: async ({ params, context }) => {
    const data = await context.queryClient.ensureQueryData(galleryQuery);
    const a = data.artists.find((x) => x.handle === params.handle);
    if (!a) throw notFound();
    return { a, data };
  },
  errorComponent: ({ error }) => <p role="alert">{error instanceof Error ? error.message : String(error)}</p>,
  notFoundComponent: Empty,
  head: ({ loaderData: d }) =>
    d ? roomHead(d.a, d.data, "es") : noindexHead("Sala no encontrada", "Esta sala no está disponible en quadreria."),
  component: EsRoomRoute,
});

function EsRoomRoute() {
  const { handle } = Route.useParams();
  const { collection, piece } = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <RoomPage
      handle={handle}
      collection={collection ?? ""}
      pieceParam={piece}
      clearPiece={() => void navigate({ search: (prev) => ({ ...prev, piece: undefined }), resetScroll: false })}
      setCol={(col) => void navigate({ search: (prev) => ({ ...prev, collection: col || undefined }) })}
    />
  );
}

function Empty() { return <p>{useT().account.empty}</p>; }