# Bookmark Hub – Dragon Ball Dashboard (Final UI patch)

This patch replaces the dashboard and sidebar presentation and adds the individual Dragon Ball artwork used by the approved preview.

## Apply

Run from the frontend project root (`~/Documents/cmd_hub/bookmark-hub-frontend`):

```bash
unzip -o ~/Downloads/bookmark-hub-dragonball-dashboard-final.zip -d .
npm run build
npm run dev
```

## What changes

- Dashboard hero with Dragon Ball logo and character artwork.
- Capsule Corp sidebar branding and Goku/Nimbus decoration.
- Character artwork on the four live statistic cards.
- Decorative images on tag-derived collection tiles and real Quick Access actions.
- Village artwork behind the lower dashboard panels.
- Existing authentication, API calls, data counts, search, create/edit/delete, pinning, recent items and pagination remain connected to the current app state.

Collections are still derived from the tags on the user's own bookmarks, snippets and commands. No demo counts or fake activity records are added. No backend/API contract is changed.
