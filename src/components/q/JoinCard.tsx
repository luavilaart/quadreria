import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useAccount } from "./AccountProvider";
import { useT } from "@/i18n";
import { usePagesCopy } from "@/i18n/pages";
import { useTaxonomy } from "./TaxonomyProvider";
import { localePath } from "@/lib/locale";

/**
 * Two big buttons beside the home tagline. Each opens the join quiz with the role
 * already chosen; the quiz ends in sign-up. Once someone has signed up, the same two buttons
 * lead to their Studio and to the art instead, so the hero never goes empty.
 */
export function JoinCard() {
  const t = useT();
  const { lang } = useTaxonomy();
  const { user, role } = useAccount();
  const signed = usePagesCopy().join;
  const c = t.home.joinCard;
  const discoverTo = localePath("/discover", lang);
  const joinTo = localePath("/join", lang);
  const base =
    "group flex w-full items-center justify-between gap-4 rounded-full px-8 py-6 font-display text-2xl active:scale-[0.98] sm:py-7 sm:text-3xl";
  if (user && role) {
    return (
      <div className="join-card-container"><nav aria-label={signed.label} className="join-card-pair">
        <Link to="/studio" className={`${base} ${role === "artist" ? "btn-artist" : "btn-collector"}`}>
          {signed.studio}
          <ArrowRight aria-hidden className="size-7 shrink-0 transition-transform group-hover:translate-x-1" />
        </Link>
        <Link to={discoverTo} className={`${base} btn-collector`}>
          {signed.findArt}
          <ArrowRight aria-hidden className="size-7 shrink-0 transition-transform group-hover:translate-x-1" />
        </Link>
      </nav></div>
    );
  }
  return (
    <div className="join-card-container"><nav aria-label={c.label} className="join-card-pair">
      <Link to={joinTo} search={{ role: "artist" }} className={`${base} btn-artist`}>
        {c.artist}
        <ArrowRight aria-hidden className="size-7 shrink-0 transition-transform group-hover:translate-x-1" />
      </Link>
      <Link to={joinTo} search={{ role: "collector" }} className={`${base} btn-collector`}>
        {c.collector}
        <ArrowRight aria-hidden className="size-7 shrink-0 transition-transform group-hover:translate-x-1" />
      </Link>
    </nav></div>
  );
}
