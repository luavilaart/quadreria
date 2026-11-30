/** Color of the tilted square over the i. Tomato is the everyday logo; the rest are brand variants. */
export type WordmarkDot = "tomato" | "pink" | "sun" | "ink";

/** The dot that stays visible on a given background, so the logo never loses its square. */
export function dotFor(background: string): WordmarkDot {
  if (background === "tomato") return "sun";
  if (background === "pink") return "ink";
  if (background === "blush") return "pink";
  return "tomato";
}
