# Dragon Ball Stat Cards – transparent artwork fix

This patch replaces the four stat-card illustrations with transparent PNG artwork.
It also removes `mix-blend-mode: multiply` and the left-to-right CSS mask that were
making the old rectangular backgrounds visible / muddying the character colors.

Files included:
- `src/features/dashboard/Dashboard.tsx`
- `src/styles-dragonball.css`
- `public/images/dragonball/stat-goku.png`
- `public/images/dragonball/stat-vegeta.png`
- `public/images/dragonball/stat-piccolo.png`
- `public/images/dragonball/stat-dragonballs.png`

Extract into the frontend repository root and allow overwriting. Then run `npm run build`.
