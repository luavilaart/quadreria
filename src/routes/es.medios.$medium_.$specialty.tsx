import {createFileRoute,notFound} from '@tanstack/react-router';
import {galleryQuery} from '@/lib/gallery';
import {noindexHead} from '@/lib/head';
import {specialtyHead} from '@/i18n/seo';
import {browseSearchValidator} from '@/data/discovery';
import {TaxonomyPage} from '@/components/q/TaxonomyPage';
export const Route=createFileRoute('/es/medios/$medium_/$specialty')({
  staticData: { sitemap: true },validateSearch:browseSearchValidator,loader:async({params,context})=>{const gallery=await context.queryClient.ensureQueryData(galleryQuery);const rows=gallery.taxonomy;const medium=rows.find(t=>t.kind==='medium'&&t.slug_es===params.medium&&t.status==='active');if(!medium)throw notFound();const specialty=rows.find(t=>t.kind==='specialty'&&t.parent_id===medium.id&&t.slug_es===params.specialty&&t.status==='active');if(!specialty)throw notFound();return {medium,specialty};},head:({loaderData:d})=>d?specialtyHead(d.medium,d.specialty,'es'):noindexHead('No disponible','Esta sección de quadreria no está disponible.'),component:Browse});
function Browse(){const {medium,specialty}=Route.useLoaderData();return <TaxonomyPage medium={medium} specialty={specialty} lang='es'/>;}
