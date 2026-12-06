BOOKMARK HUB - QUICK ACCESS TRANSPARENT ART FIX

What this patch changes:
- Replaces the four Quick Access images with individually isolated transparent PNGs.
- Removes the colored rectangular backdrops from the image files themselves.
- Keeps the pink / blue / green / orange colors on the clickable cards.
- Adds a small CSS override so the artwork stays crisp, centered and has no image frame.
- Does not change API calls, routes, CRUD behavior, authentication, or card click actions.

Apply:
1. Extract this ZIP into the frontend project root and allow overwrite of src/main.tsx.
2. Existing Dashboard.tsx already points to these same four image filenames, so no Dashboard edit is required.
3. Run: npm run build

The four PNGs replace files under public/images/dragonball/.
