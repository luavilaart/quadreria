import {createFileRoute,notFound} from '@tanstack/react-router';
import {galleryQuery} from '@/lib/gallery';
import {noindexHead} from '@/lib/head';
import {mediumHead} from '@/i18n/seo';
import {browseSearchValidator} from '@/data/discovery';
import {TaxonomyPage} from '@/components/q/TaxonomyPage';
export const Route=createFileRoute('/es/medios/$medium')({
  staticData: { sitemap: true },validateSearch:browseSearchValidator,loader:async({params,context})=>{const gallery=await context.queryClient.ensureQueryData(galleryQuery);const rows=gallery.taxonomy;const medium=rows.find(t=>t.kind==='medium'&&t.slug_es===params.medium&&t.status==='active');if(!medium)throw notFound();return {medium};},head:({loaderData:d})=>d?mediumHead(d.medium,'es'):noindexHead('No disponible','Esta sección de quadreria no está disponible.'),component:Browse});
function Browse(){const {medium}=Route.useLoaderData();return <TaxonomyPage medium={medium} lang='es'/>;}
