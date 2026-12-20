import type { TransportLeg } from '../types/itinerary';

export const TRANSPORT_LEGS: TransportLeg[] = [
  { day: 'Day 1', route: 'FCO Airport → Roma Termini', mode: 'Leonardo Express', duration: '32m', costEur: 14, costChf: 0, note: 'Every 15 mins; fixed fare.' },
  { day: 'Day 2', route: 'Rome → Florence', mode: 'Frecciarossa / Italo', duration: '1h 25m', costEur: 28, costChf: 0, note: 'Book 60–90d ahead from €14.90.' },
  { day: 'Day 4', route: 'Florence → Pisa → Cinque Terre', mode: 'Trenitalia Regional', duration: '2h 30m', costEur: 22, costChf: 0, note: 'Plus €32.50 1-day Cinque Terre Card on Day 5.' },
  { day: 'Day 6', route: 'Cinque Terre → Bolzano', mode: 'Intercity + Frecciarossa', duration: '5h 45m', costEur: 55, costChf: 0, note: 'Via Milan & Verona.' },
  { day: 'Days 6–12', route: 'East + West Dolomites Loop', mode: 'Rental Car (Bolzano 6D)', duration: '6 days', costEur: 390, costChf: 0, isGroupCost: true, note: '~€330 car + ~€60 fuel/tolls total. Bring IDP.' },
  { day: 'Day 12', route: 'Bolzano → Verona (3h) → Varenna', mode: 'Frecciarossa + Trenord', duration: '4h 30m rail', costEur: 35, costChf: 0, note: 'Store bags at Verona Porta Nuova (~€6) for lunch.' },
  { day: 'Day 14', route: 'Varenna → Milan → Brig → Zermatt', mode: 'Trenord + EuroCity + MGB', duration: '5h 15m', costEur: 15, costChf: 48, note: 'Swiss Half Fare Card kicks in at border.' },
  { day: 'Day 17', route: 'Zermatt → Lauterbrunnen', mode: 'SBB InterCity + Regio', duration: '2h 55m', costEur: 0, costChf: 36, note: 'Half Fare rate (CHF 72 full / CHF 0 STP).' },
  { day: 'Day 20', route: 'Lauterbrunnen ↔ Lucerne', mode: 'Luzern–Interlaken Express', duration: '2h 20m ew', costEur: 0, costChf: 40, note: 'Day trip return w/ Half Fare.' },
  { day: 'Day 21', route: 'Lauterbrunnen → Zurich Airport', mode: 'SBB via Interlaken/Bern', duration: '2h 43m', costEur: 0, costChf: 43.5, note: '07:31 train arrives ZRH at 10:14 AM.' },
];
