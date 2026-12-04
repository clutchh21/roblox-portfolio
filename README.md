# Clutch Roblox Portfolio

Static site (no build step), hosted on Vercel (project clutch-roblox-portfolio), auto-deployed from the `main` branch.
Live: https://clutch-roblox-portfolio.vercel.app/

## Adding work

1. Put screenshots in `images/` (e.g. `images/shop-ui-1.png`).
2. Add an entry to `projects.json`:

```json
{
  "id": "shop-ui",
  "title": "Shop UI",
  "category": "ui",
  "tags": ["In-game"],
  "images": ["images/shop-ui-1.png"],
  "link": "https://www.roblox.com/games/...",
  "linkLabel": "Play on Roblox"
}
```

- `category`: `ui` (Builds and Games sections were removed at Clutch's request).
- `tags`: anything; `Figma` and `In-game` get special colors.
- `caption` (optional, keep it a few words; Clutch prefers no long descriptions), `link` / `linkLabel` are optional.
- Newest entries go first in the list.

3. Commit and push to `main`. Vercel redeploys automatically (under a minute).
