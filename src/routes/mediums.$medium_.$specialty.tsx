import {createFileRoute,notFound} from '@tanstack/react-router';
import {galleryQuery} from '@/lib/gallery';
import {noindexHead} from '@/lib/head';
import {specialtyHead} from '@/i18n/seo';
import {browseSearchValidator} from '@/data/discovery';
import {TaxonomyPage} from '@/components/q/TaxonomyPage';
export const Route=createFileRoute('/mediums/$medium_/$specialty')({
  staticData: { sitemap: true },validateSearch:browseSearchValidator,loader:async({params,context})=>{const gallery=await context.queryClient.ensureQueryData(galleryQuery);const rows=gallery.taxonomy;const medium=rows.find(t=>t.kind==='medium'&&t.slug===params.medium&&t.status==='active');if(!medium)throw notFound();const specialty=rows.find(t=>t.kind==='specialty'&&t.parent_id===medium.id&&t.slug===params.specialty&&t.status==='active');if(!specialty)throw notFound();return {medium,specialty};},head:({loaderData:d})=>d?specialtyHead(d.medium,d.specialty,'en'):noindexHead('Unavailable','This quadreria section is unavailable.'),component:Browse});
function Browse(){const {medium,specialty}=Route.useLoaderData();return <TaxonomyPage medium={medium} specialty={specialty} lang='en'/>;}
