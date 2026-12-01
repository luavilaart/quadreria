import { createFileRoute } from "@tanstack/react-router";
import { getGallery } from "@/lib/gallery.functions";
import { getRouterInstance } from "@tanstack/react-start";
import { buildSitemapXml, sitemapStaticPaths, isSitemapRouteIncluded } from "@/lib/sitemap";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        const router = await getRouterInstance();
        if (!isSitemapRouteIncluded(router.routesById['/a/$handle'])) return new Response('Public content is unavailable', { status: 503 });
        const gallery = await getGallery();
        const xml = buildSitemapXml(gallery, sitemapStaticPaths(router), router);
        return new Response(xml, {
          status: 200,
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=300",
          },
        });
      },
    },
  },
});