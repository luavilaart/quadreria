import { useState } from "react";
import { QButton } from "./QButton";
import { wallScene } from "@/lib/marketplace";
import { useMarketplaceCopy } from "@/i18n/marketplace";
import { cn } from "@/lib/utils";

/**
 * "See it on a wall": the piece drawn to its real size above a sofa or next to a person,
 * on the artist's wall color. Works on every phone; AR can come later.
 */
export function WallPreview({ dims, src, tone, title }: { dims: { w: number; h: number }; src?: string | undefined; tone: string; title: string }) {
  const c = useMarketplaceCopy().piece;
  const [companion, setCompanion] = useState<"sofa" | "person">("sofa");
  const s = wallScene(dims, companion);
  const fmt = (n: number) => String(Math.round(n * 10) / 10);
  return (
    <figure className="w-full">
      <svg viewBox={`0 0 ${s.viewW} ${s.viewH}`} className="h-auto w-full" role="img" aria-label={c.wallNote(fmt(dims.w), fmt(dims.h))}>
        <rect x={0} y={s.viewH - 4} width={s.viewW} height={4} fill="var(--ink)" opacity=".15" />
        {src
          ? <image href={src} x={s.piece.x} y={s.piece.y} width={s.piece.w} height={s.piece.h} preserveAspectRatio="xMidYMid meet"><title>{title}</title></image>
          : <rect x={s.piece.x} y={s.piece.y} width={s.piece.w} height={s.piece.h} rx={1} fill={`var(--room-${tone})`} stroke="var(--ink)" strokeOpacity=".2" />}
        {companion === "sofa" ? (
          <g fill="var(--ink)" opacity=".22">
            <rect x={s.sofa.x} y={s.sofa.y} width={s.sofa.w} height={s.sofa.h - 12} rx={10} />
            <rect x={s.sofa.x + 8} y={s.viewH - 14} width={6} height={12} />
            <rect x={s.sofa.x + s.sofa.w - 14} y={s.viewH - 14} width={6} height={12} />
          </g>
        ) : (
          <g fill="var(--ink)" opacity=".22">
            <circle cx={s.person.x + s.person.w / 2} cy={s.person.y + 12} r={11} />
            <rect x={s.person.x} y={s.person.y + 26} width={s.person.w} height={s.person.h - 26} rx={18} />
          </g>
        )}
      </svg>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs opacity-80">
        <span>{c.wallNote(fmt(dims.w), fmt(dims.h))}</span>
        <span className="flex gap-1">
          {(["sofa", "person"] as const).map((k) => (
            <QButton key={k} aria-pressed={companion === k} onClick={() => setCompanion(k)} className={cn("chip !py-1 text-xs", companion === k && "chip-on")}>{c[k]}</QButton>
          ))}
        </span>
      </figcaption>
    </figure>
  );
}
