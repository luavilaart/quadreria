import { createFileRoute } from "@tanstack/react-router";
import { verifyCertificateFn } from "@/lib/certificates.functions";
import { VerifyCertificatePage } from "@/components/q/VerifyCertificatePage";
import { publicHead } from "@/lib/head";
import { certificateCopy } from "@/i18n/certificates";

export const Route = createFileRoute("/es/verificar/$id")({
  staticData: { sitemap: false },
  loader: ({ params }) => verifyCertificateFn({ data: { code: params.id } }),
  head: ({ params }) => publicHead({ title: `${certificateCopy.es.verify.title} · ${params.id} · quadreria`, description: certificateCopy.es.verify.description, path: `/es/verificar/${params.id}`, altPath: `/verify/${params.id}`, lang: "es", robots: "noindex" }),
  component: VerifyEsRoute,
});

function VerifyEsRoute() {
  const { id } = Route.useParams();
  const cert = Route.useLoaderData();
  return <VerifyCertificatePage cert={cert} code={id} lang="es" />;
}