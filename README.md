# Caleb's Roblox Portfolio

Static site (no build step), published with GitHub Pages from the `main` branch (root folder).
Live: https://officalvalleyjunkremoval.com/roblox-portfolio/

## Adding work

1. Put screenshots in `images/` (e.g. `images/shop-ui-1.png`).
2. Add an entry to `projects.json`:

```json
{
  "id": "shop-ui",
  "title": "Shop UI",
  "category": "ui",
  "tags": ["In-game"],
  "caption": "A one-sentence description of what was made.",
  "images": ["images/shop-ui-1.png"],
  "link": "https://www.roblox.com/games/...",
  "linkLabel": "Play on Roblox"
}
```

- `category`: `ui`, `builds`, or `games`.
- `tags`: anything; `Figma` and `In-game` get special colors.
- `link` / `linkLabel` are optional.
- Newest entries go first in the list.

3. Commit and push to `main`. GitHub Pages redeploys automatically (about 1 minute).
