import { createFileRoute } from "@tanstack/react-router";
import { verifyCertificateFn } from "@/lib/certificates.functions";
import { VerifyCertificatePage } from "@/components/q/VerifyCertificatePage";
import { publicHead } from "@/lib/head";
import { certificateCopy } from "@/i18n/certificates";

export const Route = createFileRoute("/verify/$id")({
  staticData: { sitemap: false },
  loader: ({ params }) => verifyCertificateFn({ data: { code: params.id } }),
  head: ({ params }) => publicHead({ title: `${certificateCopy.en.verify.title} · ${params.id} · quadreria`, description: certificateCopy.en.verify.description, path: `/verify/${params.id}`, altPath: `/es/verificar/${params.id}`, lang: "en", robots: "noindex" }),
  component: VerifyEnRoute,
});

function VerifyEnRoute() {
  const { id } = Route.useParams();
  const cert = Route.useLoaderData();
  return <VerifyCertificatePage cert={cert} code={id} lang="en" />;
}