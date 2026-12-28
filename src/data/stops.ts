import type { DayTrip, LatLngTuple, RouteSegment, Stop } from '../types/itinerary';

export const STOPS: Stop[] = [
  { id: 'rome', name: 'Rome', short: 'Rome', country: 'IT', lat: 41.9028, lng: 12.4964, nights: 1, dates: '11–12 Jul', color: '#B85D43', num: 1, tag: 'Arrival, Pantheon & Colosseum', img: '/images/rome.jpg', mapQ: 'Rome, Italy' },
  { id: 'florence', name: 'Florence', short: 'Florence', country: 'IT', lat: 43.7696, lng: 11.2558, nights: 2, dates: '12–14 Jul', color: '#B85D43', num: 2, tag: 'City Highlights + Tuscany Winery Tour', img: '/images/florence.jpg', mapQ: 'Florence, Italy' },
  { id: 'cinqueterre', name: 'Cinque Terre', short: 'Cinque Terre', country: 'IT', lat: 44.1458, lng: 9.6542, nights: 2, dates: '14–16 Jul', color: '#B85D43', num: 3, tag: 'Monterosso / Vernazza & 5 Villages', img: '/images/cinqueterre.jpg', mapQ: 'Monterosso al Mare, Cinque Terre, Italy' },
  { id: 'bolzano', name: 'Bolzano (Car Hub)', short: 'Bolzano', country: 'IT', lat: 46.4983, lng: 11.3548, nights: 0, dates: '16 & 22 Jul', color: '#3F6F58', num: 4, tag: 'Rental Car Pickup & Return', img: '/images/ortisei.jpg', mapQ: 'Bolzano Railway Station, Italy' },
  { id: 'cortina', name: 'East Dolomites (Dobbiaco)', short: 'E. Dolomites', country: 'IT', lat: 46.7347, lng: 12.2222, nights: 3, dates: '16–19 Jul', color: '#3F6F58', num: 5, tag: 'Tre Cime, Braies & Sorapis', img: '/images/cortina.jpg', mapQ: 'Dobbiaco, Italy' },
  { id: 'ortisei', name: 'West Dolomites (Ortisei)', short: 'W. Dolomites', country: 'IT', lat: 46.5670, lng: 11.6670, nights: 3, dates: '19–22 Jul', color: '#3F6F58', num: 6, tag: 'Seceda, Alpe di Siusi & Val di Funes', img: '/images/ortisei.jpg', mapQ: 'Ortisei, Val Gardena, Italy' },
  { id: 'como', name: 'Lake Como (Varenna)', short: 'Lake Como', country: 'IT', lat: 46.0170, lng: 9.2830, nights: 2, dates: '22–24 Jul', color: '#B85D43', num: 7, tag: 'Ferry, Balbianello & Bellagio', img: '/images/como.jpg', mapQ: 'Varenna, Lake Como, Italy' },
  { id: 'zermatt', name: 'Zermatt (Täsch)', short: 'Zermatt', country: 'CH', lat: 46.0170, lng: 7.7500, nights: 3, dates: '24–27 Jul', color: '#3D5A80', num: 8, tag: 'Matterhorn, Zmutt & 5 Lakes', img: '/images/zermatt.jpg', mapQ: 'Zermatt, Switzerland' },
  { id: 'lauterbrunnen', name: 'Lauterbrunnen', short: 'Lauterbrunnen', country: 'CH', lat: 46.5950, lng: 7.9075, nights: 3, dates: '27–30 Jul', color: '#3D5A80', num: 9, tag: 'Waterfalls, Mürren, Schilthorn & Lake Brienz', img: '/images/lauterbrunnen.jpg', mapQ: 'Lauterbrunnen, Switzerland' },
  { id: 'zurich', name: 'Zurich Airport (ZRH)', short: 'ZRH Fly Out', country: 'CH', lat: 47.4647, lng: 8.5492, nights: 0, dates: '30 Jul (1:30 PM)', color: '#1C1917', num: 10, tag: 'Departure Flight to Singapore', img: '/images/lauterbrunnen.jpg', mapQ: 'Zurich Airport, Switzerland' },
];

export const WAYPOINTS = {
  pisa: [43.7228, 10.4017] as LatLngTuple,
  milan: [45.4642, 9.1900] as LatLngTuple,
  verona: [45.4384, 10.9916] as LatLngTuple,
  domodossola: [46.1165, 8.2931] as LatLngTuple,
  brig: [46.3163, 7.9879] as LatLngTuple,
  tasch: [46.0684, 7.7777] as LatLngTuple,
  cortina: [46.5369, 12.1390] as LatLngTuple,
  spiez: [46.6833, 7.6667] as LatLngTuple,
  interlaken: [46.6830, 7.8500] as LatLngTuple,
  bern: [46.9479, 7.4446] as LatLngTuple,
};

export const ROUTE_SEGMENTS: RouteSegment[] = [
  { from: 'rome', to: 'florence', via: [], roadAlign: true, mode: 'rail-it', color: '#B85D43', label: 'Frecciarossa / Italo (1h 25m)' },
  { from: 'florence', to: 'cinqueterre', via: [WAYPOINTS.pisa], roadAlign: true, mode: 'rail-it', color: '#B85D43', label: 'Regional Train via Pisa & La Spezia (~2h 30m)' },
  { from: 'cinqueterre', to: 'bolzano', via: [WAYPOINTS.milan, WAYPOINTS.verona], roadAlign: true, mode: 'rail-it', color: '#B85D43', label: 'Intercity + Frecciarossa via Milan & Verona (~5h 45m)' },
  { from: 'bolzano', to: 'cortina', via: [WAYPOINTS.cortina], roadAlign: true, mode: 'car', color: '#3F6F58', label: 'Rental car from Bolzano to Dobbiaco via Great Dolomites Rd & Cortina (~2h 45m)' },
  { from: 'cortina', to: 'ortisei', via: [WAYPOINTS.cortina], roadAlign: true, mode: 'car', color: '#3F6F58', label: 'Rental car from Dobbiaco to Ortisei via Passo Giau & Gardena (~2h 45m)' },
  { from: 'ortisei', to: 'bolzano', via: [], roadAlign: true, mode: 'car', color: '#3F6F58', label: 'Return Rental Car at Bolzano Station (45m)' },
  { from: 'bolzano', to: 'como', via: [WAYPOINTS.verona, WAYPOINTS.milan], roadAlign: true, mode: 'rail-it', color: '#B85D43', label: 'Rail to Varenna via Milan (~4h 30m rail; optional 3h Verona stopover)' },
  { from: 'como', to: 'zermatt', via: [WAYPOINTS.milan, WAYPOINTS.domodossola, WAYPOINTS.brig, WAYPOINTS.tasch], roadAlign: true, stopRoadAt: -1, mode: 'rail-ch', color: '#3D5A80', label: 'Rail from Varenna to Täsch via Milan & Brig (~5h)' },
  { from: 'zermatt', to: 'lauterbrunnen', via: [WAYPOINTS.tasch, WAYPOINTS.brig, WAYPOINTS.spiez, WAYPOINTS.interlaken], roadAlign: true, startRoadAt: 2, mode: 'rail-ch', color: '#3D5A80', label: 'SBB via Lötschberg Tunnel, Spiez & Interlaken Ost (~2h 55m)' },
  { from: 'lauterbrunnen', to: 'zurich', via: [WAYPOINTS.interlaken, WAYPOINTS.bern], roadAlign: true, mode: 'rail-ch', color: '#3D5A80', label: 'SBB to ZRH via Interlaken Ost & Bern (~2h 43m)' },
];

export const DAY_TRIPS: DayTrip[] = [
  { id: 'dt-siena', name: 'Siena (Tuscany Trip)', baseId: 'florence', day: 3, lat: 43.3186, lng: 11.3306, note: 'Bus/train day trip', isRoad: true },
  { id: 'dt-pisa', name: 'Pisa Leaning Tower', baseId: 'florence', day: 4, lat: 43.7228, lng: 10.4017, note: '2h en-route stopover', isRoad: true },
  { id: 'dt-braies', name: 'Lago di Braies', baseId: 'cortina', day: 7, lat: 46.6947, lng: 12.0844, note: '07:00 car trip', isRoad: true },
  { id: 'dt-trecime', name: 'Tre Cime (Rif. Auronzo)', baseId: 'cortina', day: 7, lat: 46.6100, lng: 12.3000, note: 'Afternoon loop hike', isRoad: true },
  { id: 'dt-verona', name: 'Verona (3h Stopover)', baseId: 'como', day: 12, lat: 45.4384, lng: 10.9916, note: 'Arena & lunch en route', isRoad: true },
  { id: 'dt-bellagio', name: 'Bellagio & Balbianello', baseId: 'como', day: 13, lat: 45.9830, lng: 9.2500, note: 'Lake Como ferry', isRoad: false },
  { id: 'dt-gornergrat', name: 'Gornergrat (3,089m)', baseId: 'zermatt', day: 15, lat: 45.9833, lng: 7.7847, note: 'Cogwheel & Riffelsee', isRoad: false },
  { id: 'dt-schilthorn', name: 'Schilthorn / Mürren', baseId: 'lauterbrunnen', day: 19, lat: 46.5572, lng: 7.8353, note: 'Summit cable car', isRoad: false },
];
