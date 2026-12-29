# AGENTS.md

Vite + React + TypeScript + Tailwind CSS v4 + `pnpm` honeymoon planner deployed on Vercel. No auth or database of its own: the itinerary is read from Notion through one Vercel function.

## Where to edit

- Itinerary source of truth: the Notion databases Stays, Days, Plan, Food and Transport on the "Honeymoon" page. `api/itinerary.ts` reads them (env `NOTION_TOKEN`, Notion API `2025-09-03` data sources) and maps them to the app's types; `src/lib/itineraryData.tsx` loads that, caches it in `localStorage` (`itinerary_notion_v1`) and falls back to `src/data/` part by part.
- Bundled fallback itinerary, stops, transport legs, food, day alternatives (`DAY_ALTS`) and default checklist: `src/data/`. Keep it in step with Notion when you change the shape.
- Stop colours and photos, map route segments and day trips stay in code, keyed by the stay's `Key` in Notion.
- Stop hero photos: `public/images/`
- Pure budget, Swiss pass comparator, swap overrides, and OSRM helpers: `src/lib/`
- UI tabs and map/chart components: `src/components/`

## Verification

Run both before finishing a code change:

```bash
pnpm typecheck
pnpm build
```

## Gotchas

- Keep `RouteTab` mounted (hide with `hidden`) across tab switches so Leaflet does not re-initialize or re-fetch OSRM routes. Inside `RouteMap`, call `map.invalidateSize()` when the map becomes visible and `osrmQueue.cancel()` + `map.remove()` on unmount for React StrictMode.
- Preserve existing `localStorage` keys: `it_ch_checklist_v5` (checklist state), `osrm_v1_*` (cached road geometries) and `itinerary_notion_v1` (last Notion itinerary).
- Read itinerary data through `useItinerary()`, not by importing `src/data/` directly in components. `RouteTab` keys `RouteMap` on the stops so the map only re-initialises when stops change.
- `vite dev` doesn't serve `/api`, so local dev shows the bundled itinerary; use `vercel dev` to test the function.
- Day 19's Schilthorn/Jungfraujoch swap is coupled to the Transport tab's `schilthorn` / `jungfrau` excursion toggles and the Budget tab calculation (`handleToggleSchilthorn` in `src/App.tsx`).

## Workflow

Shared agent rules and git/PR habits come from `~/.agent-dna/guides/`; override here only when this repo needs a different rule.
