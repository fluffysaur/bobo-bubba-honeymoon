import type { TransportLeg } from '../types/itinerary';

export const TRANSPORT_LEGS: TransportLeg[] = [
  { day: 'Day 1', route: ['FCO Airport', 'Central Rome'], mode: 'car', service: 'Official Fixed-Rate Taxi', duration: '~45m', costEur: 55, costChf: 0, isGroupCost: true, note: 'Flat fare inside Aurelian Walls straight to hotel after SQ 366.' },
  { day: 'Day 2', route: ['Rome', 'Florence'], mode: 'train', service: 'Frecciarossa / Italo', duration: '1h 25m', costEur: 28, costChf: 0, note: 'Sales usually open ~4 months ahead; cheapest fares are non-refundable.' },
  { day: 'Day 4', route: ['Florence', 'Pisa', 'Cinque Terre'], mode: 'train', service: 'Trenitalia Regional', duration: '2h 30m', costEur: 22, costChf: 0, note: 'Plus €35 1-day Cinque Terre Card on Day 5 (high season).' },
  { day: 'Day 6', route: ['Cinque Terre', 'Bolzano'], mode: 'train', service: 'Intercity + Frecciarossa', duration: '5h 45m', costEur: 55, costChf: 0, note: 'Via Milan & Verona.' },
  { day: 'Days 6–12', route: ['East + West Dolomites Loop'], mode: 'car', service: 'Automatic Rental Car (Bolzano 6D)', duration: '6 days', costEur: 770, costChf: 0, isGroupCost: true, note: '~€690 automatic + full CDW + ~€80 fuel. Bring IDP.' },
  { day: 'Day 12', route: ['Bolzano', 'Milan', 'Varenna'], mode: 'train', service: 'Frecciarossa + Trenord', duration: '4h 30m rail', costEur: 35, costChf: 0, note: 'Straight to Como by default (optional 3h Verona stopover).' },
  { day: 'Day 14', route: ['Varenna', 'Milan', 'Brig', 'Täsch'], mode: 'train', service: 'Trenord + EuroCity + MGB', duration: '~5h', costEur: 15, costChf: 48, note: 'Swiss Half Fare Card kicks in at border.' },
  { day: 'Day 17', route: ['Täsch', 'Lauterbrunnen'], mode: 'train', service: 'SBB InterCity + Regio', duration: '~2h 45m', costEur: 0, costChf: 36, note: 'Half Fare rate (CHF 72 full / CHF 0 STP).' },
  { day: 'Day 20', route: ['Lauterbrunnen', 'Zurich Airport'], mode: 'train', service: 'SBB via Interlaken/Bern', duration: '2h 43m', costEur: 0, costChf: 43.5, note: '08:01 train arrives ZRH at 10:44 AM.' },
];
