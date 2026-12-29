# Italy × Switzerland 20-Day Route Planner (11–30 Jul 2027)

Static Vite + React + TypeScript + Tailwind CSS app featuring an interactive Leaflet map with road/rail routing, day-by-day schedule, Google Maps links, Swiss rail pass comparator, and SGD budget estimator.

## Local Development

```bash
pnpm install
pnpm dev
```

## Checks & Production Build

```bash
pnpm typecheck
pnpm build
pnpm preview
```

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import the repo in [Vercel](https://vercel.com/new). Vercel auto-detects **Vite** + `pnpm` (`pnpm build`, output directory `dist`).
3. Click **Deploy**.

## Itinerary from Notion

The itinerary lives in the Notion databases Stays, Days, Plan, Food and Transport on the "Honeymoon" page. `api/itinerary.ts` reads them on Vercel and the app falls back to `src/data/` if Notion can't be reached. Edits in Notion show on the site within about a minute.

Setup:

1. Create an internal integration at notion.so/profile/integrations with read content access, and copy its secret.
2. On the Honeymoon page, open ••• → Connections and add the integration (the five databases inherit it).
3. In Vercel → Project → Settings → Environment Variables, add `NOTION_TOKEN` with the secret for Production and Preview, then redeploy.
