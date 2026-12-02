import { type ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Wordmark } from "./Wordmark";
import { useAccount } from "./AccountProvider";
import { QButton } from "./QButton";
import { supabase } from "@/integrations/supabase/client";
import { useQueryClient } from "@tanstack/react-query";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { Menu } from "lucide-react";
import {useTaxonomy} from "./TaxonomyProvider";
import { useT } from "@/i18n";
import { legalPaths } from "@/i18n/legal";
import { localePath } from "@/lib/locale";
import { FooterNewsletter } from "./FooterNewsletter";
import { liveSocials } from "@/lib/site-socials";
import { SocialIcon } from "./SocialIcon";
import { FooterVideo } from "./FooterVideo";

export function SiteHeader() {
  const { lang, setLang, c } = useTaxonomy();
  const t = useT();
  const { user } = useAccount();
  const qc = useQueryClient();
  const navigate = useNavigate();
  async function logout() {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    await navigate({ to: "/auth", search: { next: "/" }, replace: true });
  }
  const linkCls = "hover:text-deep-pink";
  const active = { className: "text-deep-pink" };
  const otherLang = lang === "en" ? "es" : "en";
  const homeTo = localePath("/", lang);
  const discoverTo = localePath("/discover", lang);
  const eventsTo = localePath("/events", lang);
  const aboutTo = localePath("/about", lang);
  const joinTo = localePath("/join", lang);
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-wall/95 text-ink backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-5 py-3">
        <Link to={homeTo} className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap text-2xl"><Wordmark /></Link>

        {/* Desktop: the full row. */}
        <nav className="hidden items-center gap-4 text-sm sm:flex">
          <QButton aria-label={t.lang[otherLang]} onClick={() => setLang(otherLang)} className="!px-2 !py-1 text-xs">{t.lang.short[otherLang]}</QButton>
          <Link to={discoverTo} className={linkCls} activeProps={active}>{c.art}</Link>
          <Link to={eventsTo} className={linkCls} activeProps={active}>{c.events}</Link>
          <Link to={aboutTo} className={linkCls} activeProps={active}>{t.nav.about}</Link>
          {!user ? (
            <>
              <Link to="/auth" search={{ next: "/" }} className={linkCls}>{c.login}</Link>
              <Link to={joinTo} className="btn btn-primary min-h-11 !px-4 !py-2 text-sm">{c.join}</Link>
            </>
          ) : (
            <>
              <Link to="/studio" className={linkCls} activeProps={active}>{c.studio}</Link>
              <DropdownMenu>
                <DropdownMenuTrigger asChild><QButton className="!px-3 !py-2 text-sm btn-ghost">{t.account.account}</QButton></DropdownMenuTrigger>
                <DropdownMenuContent align="end"><DropdownMenuItem onClick={() => void logout()}>{t.account.logout}</DropdownMenuItem></DropdownMenuContent>
              </DropdownMenu>
            </>
          )}
        </nav>

        {/* Phone: Log in and Join stay visible; everything else sits behind the menu button. */}
        <nav className="flex items-center gap-1 text-sm sm:hidden">
          {!user && (
            <>
              <Link to="/auth" search={{ next: "/" }} className={`${linkCls} inline-flex min-h-11 min-w-11 items-center justify-center whitespace-nowrap px-1`}>{c.login}</Link>
              <Link to={joinTo} className="btn btn-primary min-h-11 !px-3 !py-2 text-sm">{c.join}</Link>
            </>
          )}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <QButton aria-label={t.nav.menu} title={t.nav.menu} className="!h-11 !w-11 !p-0"><Menu className="!size-6" /></QButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-48 p-2 text-base">
              <DropdownMenuItem asChild className="py-2.5 text-base"><Link to={discoverTo}>{c.art}</Link></DropdownMenuItem>
              <DropdownMenuItem asChild className="py-2.5 text-base"><Link to={eventsTo}>{c.events}</Link></DropdownMenuItem>
              <DropdownMenuItem asChild className="py-2.5 text-base"><Link to={aboutTo}>{t.nav.about}</Link></DropdownMenuItem>
              {user && <DropdownMenuItem asChild className="py-2.5 text-base"><Link to="/studio">{c.studio}</Link></DropdownMenuItem>}
              <DropdownMenuSeparator />
              <DropdownMenuItem lang={otherLang} className="py-2.5 text-base" onClick={() => setLang(otherLang)}>{t.lang[otherLang]}</DropdownMenuItem>
              {user && <DropdownMenuItem className="py-2.5 text-base" onClick={() => void logout()}>{t.account.logout}</DropdownMenuItem>}
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const t = useT();
  const { lang } = useTaxonomy();
  const socials = liveSocials();
  const legal = legalPaths[lang];
  const aboutTo = localePath("/about", lang);
  const howTo = localePath("/how-it-works", lang);
  const itemCls = "inline-flex min-h-11 min-w-11 items-center hover:text-deep-pink";

  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_80px] items-start gap-x-5 px-5 py-12 sm:grid-cols-[minmax(0,1fr)_140px] sm:gap-x-8">
        <div className="min-w-0">
          <Wordmark className="text-3xl" dot="pink" />
          <p className="mt-2 text-stone">{t.tagline}</p>
        </div>
        <div className="col-start-2 row-start-1 sm:row-span-2"><FooterVideo /></div>
        <div className="col-span-2 min-w-0 sm:col-span-1 sm:col-start-1">
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm">
          {t.footer.map((f, i) => (
            <li key={f}>
              {i === 0 ? <Link to={aboutTo} className={itemCls}>{f}</Link>
                : i === 3 ? <Link to={legal.refunds} className={itemCls}>{f}</Link>
                : i === 5 ? <Link to={legal.terms} className={itemCls}>{f}</Link>
                : i === 6 ? <Link to={legal.privacy} className={itemCls}>{f}</Link>
                : <Link to={howTo} {...(i === 2 ? { hash: "fees" } : i === 4 ? { hash: "faq" } : {})} className={itemCls}>{f}</Link>}
            </li>
          ))}
        </ul>
        <FooterNewsletter />
        {socials.length > 0 && (
          <ul aria-label={t.followUs} className="mt-6 flex gap-2">
            {socials.map((s) => (
              <li key={s.id}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={t.socialLink(s.label)} title={s.label} className="flex size-11 items-center justify-center rounded-full border border-line transition-colors hover:border-deep-pink hover:text-deep-pink">
                  <SocialIcon id={s.id} className="size-5" />
                </a>
              </li>
            ))}
          </ul>
        )}
        <p className="label mt-10 text-stone">© 2026 quadreria · {t.sampleShown}</p>
        </div>
      </div>
    </footer>
  );
}

export function Page({ children }: { children: ReactNode }) {
  return (<><SiteHeader /><main>{children}</main><SiteFooter /></>);
}

export function SectionTitle({ kicker, title, action }: { kicker?: string; title: string; action?: ReactNode }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
      <div>
        {kicker && <p className="label mb-1 text-deep-pink">{kicker}</p>}
        <h2 className="section-heading">{title}</h2>
      </div>
      {action}
    </div>
  );
}

export function SampleBadge() {
  const t = useT();
  return <span className="label inline-block rounded-full border border-current px-2.5 py-1 opacity-70">{t.sample}</span>;
}
