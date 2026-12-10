---
name: quadreria-motion
description: Use when adding or changing layout or animation on a quadreria page or component. Colour, type and copy rules live in src/styles.css and the README; this covers only layout rhythm and motion.
---

# quadreria: layout and motion

Use the tokens in `src/styles.css`; don't add new colours, fonts or one-off timings.

## Layout

- Phone first: every page works at 390px wide, then scales up.
- Don't stack same-shaped bands. Alternate full-width sections (a room colour, the art wall) with narrow text (`max-w-3xl`).
- Headlines and room entrances align left; leave something off-centre.
- **Art is never cropped.** Set a piece's width, never its height, and keep its real ratio. For a wall of pieces, reuse `ArtWall` (uneven salon columns) rather than a new product grid.

## Motion

Every transition uses the motion tokens, never a hard-coded duration or easing:

| Token | Value | Use |
|---|---|---|
| `--ease-out` | `cubic-bezier(.2,.8,.2,1)` | everything |
| `--motion-fast` | 150ms | button press, colour changes |
| `--motion-base` | 200ms | lifts (`artframe`, `join-role`), arrows |
| `--motion-slow` | 350ms | art tilting on the home wall (`wall-tile`) |

Existing patterns. Reuse them, don't invent new ones:

- Sections rise in on scroll: add the `reveal` class (scroll-driven, CSS only).
- Buttons press to `scale(0.97)`; arrows nudge 4px right on hover (`group-hover:translate-x-1`).
- Art frames lift 3px; home-wall art lifts 6px and tilts by `--tilt` with the one art shadow.
- The frame molding loops every 6s, linear. Confetti only on the invite page.

Animate only `transform` and `opacity`. Every new animation gets a `prefers-reduced-motion: reduce` rule that stops it.
