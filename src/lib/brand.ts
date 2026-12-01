/** Color of the tilted square over the i. Tomato is the everyday logo; the rest are brand variants. */
/** No yellow in the logo: the dot is tomato, pink or ink. "pink-edged" adds a thin cream edge so pink shows on tomato. */
export type WordmarkDot = "tomato" | "pink" | "pink-edged" | "ink";

/** The dot that stays visible on a given background, so the logo never loses its square. */
export function dotFor(background: string): WordmarkDot {
  if (background === "tomato") return "pink-edged";
  if (background === "pink") return "ink";
  if (background === "blush") return "pink";
  return "tomato";
}
