# Brand colors and logo

quadreria has two brand colors. **Tomato is the main color** and **hot pink is the accent**.

| Token | Color | Use it for |
| --- | --- | --- |
| `tomato` | #E55C32 | Main buttons (`btn-primary`), the artist side, the logo dot |
| `deep-tomato` | #C14720 | Button hover (with cream text), delete and error messages |
| `pink` | #F942B2 (neon, near Pantone 806 C) | Accent fills: hearts, progress bars, Pro badge, collector step numbers, `btn-accent` |
| `deep-pink` | #C10F82 | Accent text on the wall or cards: links, active nav, kickers, icons, numbers |
| `pink-soft` | #FFDDEC | Menu hover, `chip-pink` |
| `sun` | #F2B036 | Draft status, logo dot on tomato |

## Neon pink on screen and in print

- **Print:** ask for **Pantone 806 C** (a fluorescent ink). Neon inks can't be matched in plain CMYK, so for regular 4-color printing use the closest process mix your printer suggests and expect it to look flatter.
- **Logo files and social:** #FF3EB5, the usual screen value for 806 C.
- **Website:** #F942B2 on ordinary screens (a hair darker, so pink shapes keep 3:1 on the cream wall), and a brighter wide-gamut pink on phones and Macs that can show it.

## Readability rules (WCAG AA)

- On `pink` and `tomato`, write in **ink**. Ink on pink is 5.4:1.
- On the wall or a card, pink text must be **`deep-pink`** (5.3:1). Plain `pink` is 3.0:1, so use it only for shapes and fills, never for small text.
- On hover, `deep-tomato` and `deep-pink` buttons switch the text to cream (wall).
- Keep warnings and delete buttons in `deep-tomato`, so pink always means "look here", never "careful".
- `src/test/brand-palette.test.ts` checks these numbers.

## Logo files (`public/brand/`)

The letters are outlined, so the files look right anywhere, even without the Fraunces font.

| File | When to use it |
| --- | --- |
| `wordmark-tomato.svg` | The everyday logo on light backgrounds (site header) |
| `wordmark-pink.svg` | Pink-dot variant on light backgrounds: footer, social posts, pride and event campaigns |
| `wordmark-cream-pink.svg` | On dark photos and video (cream letters, pink dot) |
| `wordmark-on-tomato.svg` | Tomato block, sun dot: stickers, merch, artist-side promos |
| `wordmark-on-pink.svg` | Hot pink block, cream dot: collector-side promos, event posters |
| `wordmark-on-ink.svg` | Ink block, pink dot: night mode, dark merch |
| `icon-tomato.svg` | Main app icon and favicon (`public/favicon.svg`) |
| `icon-duo.svg` | Tomato icon with a pink square: profile pictures where you want both colors |
| `icon-pink.svg` | Hot pink icon: campaigns, highlights covers |
| `icon-ink-pink.svg` | Dark icon with a pink q: dark mode and highlights covers |

In code, `<Wordmark dot="pink" />` switches the dot. `dotFor(background)` in `src/lib/brand.ts` picks a dot that stays visible on a colored background.
