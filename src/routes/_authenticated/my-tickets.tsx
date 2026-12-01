import { createFileRoute, redirect } from '@tanstack/react-router';
import { copyFor, langOf } from '@/i18n';
import { noindexHead } from '@/lib/head';
export const Route=createFileRoute('/_authenticated/my-tickets')({
  staticData: { sitemap: false },beforeLoad:()=>{throw redirect({to:'/studio',replace:true});},head:({match})=>{const t=copyFor(langOf(match.context));return noindexHead(t.account.tickets,t.account.ticketsDescription);}});
