# Brand colors and logo

quadreria has two brand colors. **Tomato is the main color** and **neon pink is the accent**.

Each side of the marketplace also has its own color:

- **Artists are neon pink.** Use `artist` / `artist-deep` and `btn-artist`: "I make art", "Open your room", the artist steps on How it works, the artist join progress bar.
- **Collectors are tomato.** Use `collector` / `collector-deep` and `btn-collector`: "I'm looking for art", "Find art", the collector steps, the collector join progress bar.
- Keep cream or ink between a pink and a tomato area. The two are almost equally bright (about 1.1:1), so where they touch they shimmer and blur together.

| Token | Color | Use it for |
| --- | --- | --- |
| `tomato` | #E55C32 | Main buttons (`btn-primary`), the collector side, the logo dot |
| `deep-tomato` | #C14720 | Button hover (with cream text), delete and error messages |
| `pink` | #F942B2 (neon, near Pantone 806 C) | The artist side, plus accent fills: hearts, media progress, Pro badge, `btn-accent` |
| `deep-pink` | #C10F82 | Accent text on the wall or cards: links, active nav, kickers, icons, numbers |
| `pink-strong` | #D5128D | Any pink surface with words on it: artist buttons, step numbers, Pro badge, pink invites. Always cream letters (4.5:1) |
| `pink-soft` | #FFDDEC | Menu hover, `chip-pink` (pale, so ink letters) |
| `sun` | #F2B036 | Utility only: draft status and one confetti color. Never in the logo. Not a brand color; always with ink text and a word, never as text or thin lines on cream (1.8:1) |

## Neon pink on screen and in print

- **Print:** ask for **Pantone 806 C** (a fluorescent ink). Neon inks can't be matched in plain CMYK, so for regular 4-color printing use the closest process mix your printer suggests and expect it to look flatter.
- **Logo files and social:** #FF3EB5, the usual screen value for 806 C.
- **Website:** #F942B2 on ordinary screens (a hair darker, so pink shapes keep 3:1 on the cream wall), and a brighter wide-gamut pink on phones and Macs that can show it.

## Readability rules (WCAG AA)

- **Pink background, cream letters.** Anything pink that carries words uses `pink-strong` (#D5128D) with cream, 4.5:1. The brighter neon `pink` only has 3.0:1 with cream, so keep it for shapes with no words: hearts, progress bars, the logo dot, confetti. Logo blocks and icons may use neon with cream because the letters are large.
- **Pressed pink buttons swap colors:** cream fill, `pink-strong` letters and a pink edge (still 4.5:1).
- On `tomato`, write in **ink** (4.9:1).
- On the wall or a card, pink text must be **`deep-pink`** (5.3:1). Plain `pink` is 3.0:1, so use it only for shapes and fills, never for small text.
- On hover, `deep-tomato` and `deep-pink` buttons switch the text to cream (wall).
- Keep warnings and delete buttons in `deep-tomato`, so pink always means "look here", never "careful".
- `src/test/brand-palette.test.ts` checks these numbers.

## Logo files (`public/brand/`)

The logo has no yellow. The dot is tomato, neon pink or ink.


The letters are outlined, so the files look right anywhere, even without the Fraunces font.

| File | When to use it |
| --- | --- |
| `wordmark-tomato.svg` | The everyday logo on light backgrounds (site header) |
| `wordmark-pink.svg` | Pink-dot variant on light backgrounds: footer, social posts, pride and event campaigns |
| `wordmark-cream-pink.svg` | On dark photos and video (cream letters, pink dot) |
| `wordmark-on-tomato.svg` | Tomato block, pink dot with a thin cream edge (so the pink doesn't melt into the tomato): collector-side promos, stickers, merch |
| `wordmark-on-pink.svg` | Neon pink block, cream letters, ink dot: artist-side promos, open calls, event posters |
| `wordmark-on-ink.svg` | Ink block, pink dot: night mode, dark merch |
| `icon-tomato.svg` | Main app icon and favicon (`public/favicon.svg`) |
| `icon-duo.svg` | Tomato icon with a pink square: profile pictures where you want both colors |
| `icon-pink.svg` | Neon pink icon with a cream q: artist campaigns, highlights covers |
| `icon-ink-pink.svg` | Dark icon with a pink q: dark mode and highlights covers |

In code, `<Wordmark dot="pink" />` switches the dot. `dotFor(background)` in `src/lib/brand.ts` picks a dot that stays visible on a colored background.
