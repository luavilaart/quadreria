import { createFileRoute } from "@tanstack/react-router";
import { verifyCertificateFn } from "@/lib/certificates.functions";
import { VerifyCertificatePage } from "@/components/q/VerifyCertificatePage";
import { pageHead } from "@/lib/head";
import { certificateCopy } from "@/i18n/certificates";

export const Route = createFileRoute("/verify/$id")({
  loader: ({ params }) => verifyCertificateFn({ data: { code: params.id } }),
  head: ({ params }) => pageHead(`${certificateCopy.en.verify.title} · ${params.id}`, certificateCopy.en.verify.description),
  component: VerifyEnRoute,
});

function VerifyEnRoute() {
  const { id } = Route.useParams();
  const cert = Route.useLoaderData();
  return <VerifyCertificatePage cert={cert} code={id} lang="en" />;
}