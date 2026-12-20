import type { DayTrip, LatLngTuple, RouteSegment, Stop } from '../types/itinerary';

export const STOPS: Stop[] = [
  { id: 'rome', name: 'Rome', short: 'Rome', country: 'IT', lat: 41.9028, lng: 12.4964, nights: 1, dates: '11–12 Jul', color: '#e11d48', num: 1, tag: 'Arrival · Pantheon & Colosseum', img: '/images/rome.jpg', mapQ: 'Rome, Italy' },
  { id: 'florence', name: 'Florence', short: 'Florence', country: 'IT', lat: 43.7696, lng: 11.2558, nights: 2, dates: '12–14 Jul', color: '#e11d48', num: 2, tag: 'City Highlights + Tuscany Trip', img: '/images/florence.jpg', mapQ: 'Florence, Italy' },
  { id: 'cinqueterre', name: 'Cinque Terre', short: 'Cinque Terre', country: 'IT', lat: 44.1458, lng: 9.6542, nights: 2, dates: '14–16 Jul', color: '#e11d48', num: 3, tag: 'Monterosso / Levanto & 5 Villages', img: '/images/cinqueterre.jpg', mapQ: 'Monterosso al Mare, Cinque Terre, Italy' },
  { id: 'bolzano', name: 'Bolzano (Car Hub)', short: 'Bolzano', country: 'IT', lat: 46.4983, lng: 11.3548, nights: 0, dates: '16 & 22 Jul', color: '#059669', num: 4, tag: 'Rental Car Pickup & Return', img: '/images/ortisei.jpg', mapQ: 'Bolzano Railway Station, Italy' },
  { id: 'cortina', name: 'East Dolomites (Cortina)', short: 'E. Dolomites', country: 'IT', lat: 46.5369, lng: 12.1390, nights: 3, dates: '16–19 Jul', color: '#059669', num: 5, tag: 'Tre Cime, Braies & Sorapis', img: '/images/cortina.jpg', mapQ: "Cortina d'Ampezzo, Italy" },
  { id: 'ortisei', name: 'West Dolomites (Ortisei)', short: 'W. Dolomites', country: 'IT', lat: 46.5670, lng: 11.6670, nights: 3, dates: '19–22 Jul', color: '#059669', num: 6, tag: 'Seceda, Val di Funes & Alpe di Siusi', img: '/images/ortisei.jpg', mapQ: 'Ortisei, Val Gardena, Italy' },
  { id: 'como', name: 'Lake Como (Varenna)', short: 'Lake Como', country: 'IT', lat: 46.0170, lng: 9.2830, nights: 2, dates: '22–24 Jul', color: '#e11d48', num: 7, tag: 'Verona Stopover + Varenna & Bellagio', img: '/images/como.jpg', mapQ: 'Varenna, Lake Como, Italy' },
  { id: 'zermatt', name: 'Zermatt', short: 'Zermatt', country: 'CH', lat: 46.0170, lng: 7.7500, nights: 3, dates: '24–27 Jul', color: '#2563eb', num: 8, tag: 'Matterhorn · Gornergrat · 5 Lakes', img: '/images/zermatt.jpg', mapQ: 'Zermatt, Switzerland' },
  { id: 'lauterbrunnen', name: 'Lauterbrunnen', short: 'Lauterbrunnen', country: 'CH', lat: 46.5950, lng: 7.9075, nights: 4, dates: '27–31 Jul', color: '#2563eb', num: 9, tag: 'Waterfalls, Schilthorn, Brienz & Lucerne Day', img: '/images/lauterbrunnen.jpg', mapQ: 'Lauterbrunnen, Switzerland' },
  { id: 'zurich', name: 'Zurich Airport (ZRH)', short: 'ZRH Fly Out', country: 'CH', lat: 47.4647, lng: 8.5492, nights: 0, dates: '31 Jul (1 PM)', color: '#0f172a', num: 10, tag: 'Departure Flight to Singapore', img: '/images/lauterbrunnen.jpg', mapQ: 'Zurich Airport, Switzerland' },
];

export const WAYPOINTS = {
  pisa: [43.7228, 10.4017] as LatLngTuple,
  milan: [45.4642, 9.1900] as LatLngTuple,
  verona: [45.4384, 10.9916] as LatLngTuple,
  domodossola: [46.1165, 8.2931] as LatLngTuple,
  brig: [46.3163, 7.9879] as LatLngTuple,
  tasch: [46.0684, 7.7777] as LatLngTuple,
  spiez: [46.6833, 7.6667] as LatLngTuple,
  interlaken: [46.6830, 7.8500] as LatLngTuple,
  bern: [46.9479, 7.4446] as LatLngTuple,
};

export const ROUTE_SEGMENTS: RouteSegment[] = [
  { from: 'rome', to: 'florence', via: [], roadAlign: true, mode: 'rail-it', color: '#e11d48', label: 'Frecciarossa / Italo (1h 25m)' },
  { from: 'florence', to: 'cinqueterre', via: [WAYPOINTS.pisa], roadAlign: true, mode: 'rail-it', color: '#e11d48', label: 'Regional Train via Pisa & La Spezia (~2h 30m)' },
  { from: 'cinqueterre', to: 'bolzano', via: [WAYPOINTS.milan, WAYPOINTS.verona], roadAlign: true, mode: 'rail-it', color: '#e11d48', label: 'Intercity + Frecciarossa via Milan & Verona (~5h 45m)' },
  { from: 'bolzano', to: 'cortina', via: [], roadAlign: true, mode: 'car', color: '#059669', label: 'Rental Car: Bolzano → Great Dolomites Rd → Cortina (~2h 15m)' },
  { from: 'cortina', to: 'ortisei', via: [], roadAlign: true, mode: 'car', color: '#059669', label: 'Rental Car: Cortina → Passo Giau/Gardena → Ortisei (~2h)' },
  { from: 'ortisei', to: 'bolzano', via: [], roadAlign: true, mode: 'car', color: '#059669', label: 'Return Rental Car at Bolzano Station (45m)' },
  { from: 'bolzano', to: 'como', via: [WAYPOINTS.verona, WAYPOINTS.milan], roadAlign: true, mode: 'rail-it', color: '#e11d48', label: 'Rail via Verona (3h stopover!) & Milan → Varenna (~4h 30m rail)' },
  { from: 'como', to: 'zermatt', via: [WAYPOINTS.milan, WAYPOINTS.domodossola, WAYPOINTS.brig, WAYPOINTS.tasch], roadAlign: true, stopRoadAt: -1, mode: 'rail-ch', color: '#2563eb', label: 'Direct Rail: Varenna → Milan → Brig → Zermatt (~5h 15m)' },
  { from: 'zermatt', to: 'lauterbrunnen', via: [WAYPOINTS.tasch, WAYPOINTS.brig, WAYPOINTS.spiez, WAYPOINTS.interlaken], roadAlign: true, startRoadAt: 2, mode: 'rail-ch', color: '#2563eb', label: 'SBB via Lötschberg Tunnel, Spiez & Interlaken Ost (~2h 55m)' },
  { from: 'lauterbrunnen', to: 'zurich', via: [WAYPOINTS.interlaken, WAYPOINTS.bern], roadAlign: true, mode: 'rail-ch', color: '#2563eb', label: 'SBB via Interlaken Ost & Bern → ZRH (~2h 43m)' },
];

export const DAY_TRIPS: DayTrip[] = [
  { id: 'dt-siena', name: 'Siena (Tuscany Trip)', baseId: 'florence', day: 3, lat: 43.3186, lng: 11.3306, note: 'Day 3 · Bus/train day trip', isRoad: true },
  { id: 'dt-pisa', name: 'Pisa Leaning Tower', baseId: 'florence', day: 4, lat: 43.7228, lng: 10.4017, note: 'Day 4 · 2h en-route stopover', isRoad: true },
  { id: 'dt-braies', name: 'Lago di Braies', baseId: 'cortina', day: 7, lat: 46.6947, lng: 12.0844, note: 'Day 7 · 07:00 car trip', isRoad: true },
  { id: 'dt-trecime', name: 'Tre Cime (Rif. Auronzo)', baseId: 'cortina', day: 7, lat: 46.6100, lng: 12.3000, note: 'Day 7 · Afternoon loop hike', isRoad: true },
  { id: 'dt-verona', name: 'Verona (3h Stopover)', baseId: 'como', day: 12, lat: 45.4384, lng: 10.9916, note: 'Day 12 · Arena & lunch en route', isRoad: true },
  { id: 'dt-bellagio', name: 'Bellagio & Balbianello', baseId: 'como', day: 13, lat: 45.9830, lng: 9.2500, note: 'Day 13 · Lake Como ferry', isRoad: false },
  { id: 'dt-gornergrat', name: 'Gornergrat (3,089m)', baseId: 'zermatt', day: 15, lat: 45.9833, lng: 7.7847, note: 'Day 15 · Cogwheel & Riffelsee', isRoad: false },
  { id: 'dt-schilthorn', name: 'Schilthorn / Mürren', baseId: 'lauterbrunnen', day: 19, lat: 46.5572, lng: 7.8353, note: 'Day 19 · Summit cable car', isRoad: false },
  { id: 'dt-lucerne', name: 'Lucerne (Day Trip)', baseId: 'lauterbrunnen', day: 20, lat: 47.0502, lng: 8.3093, note: 'Day 20 · Luzern–Interlaken Express', isRoad: true },
];
