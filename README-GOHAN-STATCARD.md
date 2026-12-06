# Bookmark Hub – Replace Vegeta with Gohan

This patch replaces the Commands stat-card artwork (Vegeta) with the Gohan sticker image supplied in the conversation.

- The checkerboard background was removed and the sticker's white outline was retained as transparent PNG artwork.
- Dashboard.tsx now points the Commands card to `stat-gohan.png`.
- The Commands card artwork uses a taller, contained layout so the complete Gohan sticker remains visible instead of being cropped.
- API, data, navigation, and CRUD logic are unchanged.

## Apply
Extract this ZIP into the `bookmark-hub-frontend` project root and allow overwriting files. Then run:

```bash
npm run build
```
