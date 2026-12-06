# Bookmark Hub – Dragon Ball Dashboard Reference Match

This patch updates the dashboard composition to more closely match the user-provided reference:
- Uses a cropped masthead from the supplied reference image as the actual dashboard banner.
- Places live statistic cards directly beneath the banner.
- Adds a prominent global search bar.
- Renders four live collection shortcuts (real tags when available, otherwise live content-type counts).
- Uses compact square Quick Access cards.
- Separates Recent Bookmarks from Latest Activity, both derived from current API-backed items.

No API endpoints, request payloads, authentication logic, or database behavior are changed.

Apply the ZIP at the frontend project root and run `npm run build`.
