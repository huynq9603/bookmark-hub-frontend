# Bookmark Hub – Stat Cards Artwork Fix

This patch updates only the Dashboard stat-card component, Dragon Ball theme CSS,
and the four stat illustrations.

Changes:
- Replaces the Goku stat illustration with the full chibi Goku-on-Nimbus cutout.
- Removes the white square background from the Dragon Balls illustration.
- Keeps artwork inside each rounded card using `object-fit: contain`, consistent
  positioning and responsive sizing so the image is not clipped by its frame.
- Leaves API calls, data models, navigation, and CRUD behavior unchanged.

## Apply
Extract this ZIP into the `bookmark-hub-frontend` project root and allow overwriting.
Then run `npm run build`.
