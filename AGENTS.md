# AGENTS.md

Static Vite + React + TypeScript + Tailwind CSS v4 + `pnpm` honeymoon planner deployed on Vercel (no backend, auth, or database).

## Where to edit

- Itinerary, stops, transport legs, and default checklist: `src/data/`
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
- Preserve existing `localStorage` keys: `it_ch_checklist_v5` (checklist state) and `osrm_v1_*` (cached road geometries).
- Day 19's Schilthorn/Jungfraujoch swap is coupled to the Transport tab's `schilthorn` / `jungfrau` excursion toggles and the Budget tab calculation (`handleToggleSchilthorn` in `src/App.tsx`).

## Workflow

Shared agent rules and git/PR habits come from `~/.agent-dna/guides/`; override here only when this repo needs a different rule.
