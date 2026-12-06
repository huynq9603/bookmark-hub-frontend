Bookmark Hub – Dragon Ball full-page background with characters

This patch replaces the full-page wallpaper with a newly generated panoramic
illustration that combines:
- Dragon Ball characters across the upper part of the scene
- Capsule Corp futuristic city, sky, clouds, mountains, waterfall, waterway,
  elevated road and greenery in the lower part
- No screenshot, no dashboard UI baked into the image, and no separate hero
  banner image element

It keeps the current HTML hero text/cards and the seamless page background.
Only these files are included:
- src/styles.css
- public/images/dragonball/bg-west-city.webp

Apply from the bookmark-hub-frontend project root:
  unzip -o ~/Downloads/bookmark-hub-character-background.zip -d .
  npm run build
