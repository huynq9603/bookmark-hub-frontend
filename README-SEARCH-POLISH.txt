Bookmark Hub – Search bar visual polish

This patch updates only src/styles.css. It styles the two existing search controls:
- The compact global search in the top navigation.
- The larger primary search bar on the Dashboard.

Both now share the Capsule Corp blue/white glass palette, rounded pill shape,
blue focus ring, readable placeholder, and matching Dragon Ball orange accent.
The dashboard search remains visually primary; the top navigation search is
intentionally smaller and quieter.

No React/TypeScript, API, search logic, keyboard shortcut, or component behavior
is changed.

Apply from the bookmark-hub-frontend project root:
  unzip -o ~/Downloads/bookmark-hub-search-polish.zip -d .
  npm run build
