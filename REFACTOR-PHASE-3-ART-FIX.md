# Bookmark Hub — Phase 3 artwork correction

This patch corrects the previous Dragon Ball visual redesign by replacing the CSS placeholder hero art with a real illustrated Capsule Corp / Dragon Ball-inspired banner.

## Files
- `src/features/dashboard/Dashboard.tsx` — keeps the corrected JSX and removes placeholder CSS characters.
- `src/styles-dragonball.css` — adds the full illustrated hero banner and stronger visual treatment for dashboard cards.
- `public/dragonball-hero.webp` — new hero artwork asset.

## Apply
Extract this ZIP into the frontend project root and allow overwriting files. Then run `npm run build`.

No API, authentication, database, or business logic is changed.
