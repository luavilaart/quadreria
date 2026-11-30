import { cn } from "@/lib/utils";
import type { WordmarkDot } from "@/lib/brand";

const dotClass: Record<WordmarkDot, string> = {
  tomato: "bg-tomato",
  pink: "bg-pink",
  sun: "bg-sun",
  ink: "bg-ink",
};

/**
 * "quadreria" with the i-dot replaced by a tilted square.
 * dot picks the square's color (tomato by default). onTomato is kept as a shortcut for dot="sun".
 */
export function Wordmark({
  className,
  dot,
  onTomato = false,
}: {
  className?: string;
  dot?: WordmarkDot;
  onTomato?: boolean;
}) {
  const color = dot ?? (onTomato ? "sun" : "tomato");
  return (
    <span
      className={cn("font-display inline-block leading-none lowercase", className)}
      aria-label="quadreria"
    >
      <span aria-hidden>
        quadrer
        <span className="relative inline-block">
          ı
          <span
            className={cn("absolute left-1/2 rounded-[0.04em]", dotClass[color])}
            style={{
              width: "0.19em",
              height: "0.19em",
              top: "0.2em",
              transform: "translateX(-50%) rotate(12deg)",
            }}
          />
        </span>
        a
      </span>
    </span>
  );
}
