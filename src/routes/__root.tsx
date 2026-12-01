import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useLocation,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import { TaxonomyProvider, useTaxonomy } from "@/components/q/TaxonomyProvider";
import { AccountProvider } from "@/components/q/AccountProvider";
import { Toaster } from "@/components/ui/sonner";
import appCss from "../styles.css?url";
import { Page } from "@/components/q/Shell";
import { useT } from "@/i18n";
import { langFromPath, localePath } from "@/lib/locale";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  const t = useT();
  const { lang } = useTaxonomy();
  useEffect(() => {
    document.title = `${t.errors.notFoundTitle} · quadreria`;
    const marker = document.querySelector('meta[name="robots"][content="noindex"]');
    return () => { marker?.remove(); };
  }, [t.errors.notFoundTitle]);
  return (
    <><meta name="robots" content="noindex" /><Page><div className="mx-auto max-w-6xl px-5 py-16">
      <div className="max-w-md text-center">
        <p aria-hidden className="font-display text-7xl">404</p>
        <h1 className="mt-4 text-3xl">{t.errors.notFoundTitle}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {t.errors.notFoundBody}
        </p>
        <div className="mt-6">
          <Link
            to={localePath("/", lang)}
            className="btn btn-primary"
          >
            {t.errors.home}
          </Link>
        </div>
      </div>
    </div></Page></>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  staticData: { sitemap: false },
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "quadreria · Buy art and hire artists in Honduras" },
      { name: "description", content: "An online gallery where every artist has a room. Buy art, hire artists, join their events." },
      { property: "og:title", content: "quadreria" },
      { property: "og:description", content: "Hire the artist, not the gig." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
          ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Jost:wght@400;500;600&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const htmlLang = langFromPath(pathname);
  return (
    <html lang={htmlLang}>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <AccountProvider><TaxonomyProvider><HtmlLang /><Outlet /><Toaster /></TaxonomyProvider></AccountProvider>
    </QueryClientProvider>
  );
}

/** Keeps <html lang> in step with the ES/EN toggle so screen readers use the right voice. */
function HtmlLang() {
  const { lang } = useTaxonomy();
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  return null;
}
