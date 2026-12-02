import { useSuspenseQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { galleryQuery } from "@/lib/gallery";
import { useTaxonomy } from "./TaxonomyProvider";
import { Art } from "./Art";
import { homeWallPieces } from "@/lib/home-wall";

/**
 * The home "wall of work": images only, a piece from each artist (two when there are few
 * artists), hung in uneven columns like a salon wall. Never cropped.
 */
export function ArtWall({ max = 6 }: { max?: number }) {
  const { lang } = useTaxonomy();
  const { data } = useSuspenseQuery(galleryQuery);
  const picks = homeWallPieces(data.pieces, max);
  if (!picks.length) return null;
  return (
    <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory items-start gap-4 overflow-x-auto px-5 py-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-6">
      {picks.map((p) => (
        <Link
          key={p.id}
          to={lang === "es" ? "/es/a/$handle/p/$id" : "/a/$handle/p/$id"}
          params={{ handle: p.artist, id: p.id }}
          aria-label={`${p.title} · ${p.artistName}`}
          className="artframe group relative block w-[140px] shrink-0 snap-start sm:w-auto"
        >
          <Art ratio={p.ratio} tone={p.tone} shape={p.shape} src={p.images[0]} title={p.title} />
          <span className="pointer-events-none absolute inset-x-2.5 bottom-2.5 rounded-b-md bg-ink/75 px-3 py-2 text-xs text-wall opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            {p.artistName}
          </span>
        </Link>
      ))}
    </div>
  );
}
