import { createFileRoute } from "@tanstack/react-router";
import { DiscoverPage } from "@/components/pages/DiscoverPage";
import { galleryQuery } from "@/lib/gallery";
import { discoverHead } from "@/i18n/seo";
import { browseSearchValidator } from "@/data/discovery";

export const Route = createFileRoute("/es/descubrir")({
  staticData: { sitemap: true },
  validateSearch: browseSearchValidator,
  loader: ({ context }) => context.queryClient.ensureQueryData(galleryQuery),
  head: () => discoverHead("es"),
  component: DiscoverPage,
});