# Hero brand alignment correction

This patch replaces only `src/styles.css`.

It corrects the previous centered/narrow brand block:
- Aligns the DRAGON BALL logo to the upper-left, as in the reference image.
- Places Bookmark Hub and the tagline directly below it, left-aligned.
- Gives the brand block enough width so the logo is not squeezed into a narrow column.
- Keeps the welcome card, banner artwork, and app logic unchanged.

From the `bookmark-hub-frontend` project root:
```bash
unzip -o ~/Downloads/bookmark-hub-hero-brand-left-align.zip -d .
npm run build
```
