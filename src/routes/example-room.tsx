import { createFileRoute } from "@tanstack/react-router";
import { ExampleRoomPage } from "@/components/pages/ExampleRoomPage";
import { galleryQuery } from "@/lib/gallery";
import { exampleRoomHead } from "@/i18n/seo";

export const Route = createFileRoute("/example-room")({
  staticData: { sitemap: true },
  loader: ({ context }) => context.queryClient.ensureQueryData(galleryQuery),
  head: () => exampleRoomHead("en"),
  component: ExampleRoomPage,
});
