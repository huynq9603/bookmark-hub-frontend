# Bookmark Hub - Dragon Ball image integration

This is a source patch based on the previous Dragon Ball dashboard patch. It includes updated dashboard/sidebar/CSS files and the nine images from the ZIP you uploaded.

## Apply
1. Extract this ZIP into the root of `bookmark-hub-frontend`.
2. Allow files to merge/overwrite.
3. Run `npm run build`.

The app logic, API calls, authentication, CRUD and database contracts are unchanged.

## Image mapping
- `hero-banner.png`: top dashboard banner
- `goku-nimbus.png`: lower sidebar character
- `vegeta-chibi.jpeg`, `gohan-chibi.png`, `frieza-chibi.jpeg`, `dragon-balls.jpeg`: statistic cards
- `capsule-corp.jpg`, `gohan-chibi.png`, `dragon-balls.jpeg`, `anywhere-door.jpeg`: collection tile decorations
- `anywhere-door.jpeg`, `capsule-corp.jpg`, `dragon-radar.jpeg`, `dragon-balls.jpeg`: Quick Access illustrations

All images are served from `/images/dragonball/`.
