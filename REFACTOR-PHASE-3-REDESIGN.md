# Bookmark Hub – Dragon Ball Dashboard Redesign

This is a patch for the existing Phase 2 frontend structure. Extract it into the project root and allow overwriting files.

## Files included
- `src/features/dashboard/Dashboard.tsx` – rebuilt dashboard layout using live API-backed counts, current recent/pinned data, and tags derived from existing bookmark/snippet/command records.
- `src/components/layout/AppSidebar.tsx` – Capsule Corp-inspired sidebar; existing navigation and logout callbacks are preserved.
- `src/App.tsx` – passes the existing global-search state into the dashboard.
- `src/main.tsx` – loads the visual override stylesheet.
- `src/styles-dragonball.css` – light blue Capsule Corp visual system and responsive layout.
- `public/images/dragonball-capsule-banner.png` – generated banner artwork used by the dashboard and auth screen.

No API endpoints, request payloads, authentication behavior, or database models are changed. The Collections panel is derived from tags already present on bookmarks, snippets, and commands. The right lower panel shows pinned items; no fake activity feed or hard-coded demo counts are introduced.

## Apply
Extract this ZIP into the root of `bookmark-hub-frontend`, overwrite matching files, then run:

```bash
npm run build
npm run dev
```
