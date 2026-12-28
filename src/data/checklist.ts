import type { ChecklistItem } from '../types/itinerary';

// Sorted by target book-by date. Windows from the official sites where they publish one
// (Colosseum 30 days ahead, SBB 180 days ahead, Braies parking reopens May 2027);
// Accademia, Balbianello, Tre Cime and Italo windows are not officially published.
export const CHECKLIST_DEFAULT: ChecklistItem[] = [
  { id: 'c10', text: 'Book Cathay Pacific return flight (30 Jul ZRH 13:30 → HKG → SIN)', done: false, bookBy: '2026-12-31' },
  { id: 'c2', text: 'Book Ortisei 3★ B&B and Varenna hotel (free cancellation)', done: false, bookBy: '2027-01-15' },
  { id: 'c11', text: 'Book Rome (Monti/Centro), Florence & Monterosso stays', done: false, bookBy: '2027-01-31' },
  { id: 'c13', text: 'Book Dobbiaco, Täsch & Lauterbrunnen stays', done: false, bookBy: '2027-01-31' },
  { id: 'c3', text: 'Reserve Bolzano station rental car (16–22 Jul, automatic + full CDW), recheck price in June', done: false, bookBy: '2027-01-31' },
  { id: 'c6', text: 'Book Milan → Brig EuroCity for Sat 24 Jul (sales open ~25 Jan)', done: false, bookBy: '2027-02-28' },
  { id: 'c14', text: 'Book Rome → Florence train for Mon 12 Jul (sales open ~mid-Mar)', done: false, bookBy: '2027-03-31' },
  { id: 'c4', text: 'Book Lago di Braies parking for 17 Jul if needed (system opens May)', done: false, bookBy: '2027-05-31' },
  { id: 'c5', text: 'Book Colosseum entry for Mon 12 Jul 08:30 (opens 12 Jun, bring IDs)', done: false, bookBy: '2027-06-12' },
  { id: 'c12', text: 'Call Chez Vrony for Mon 26 Jul Findeln lunch', done: false, bookBy: '2027-06-15' },
  { id: 'c15', text: 'Book Accademia for Wed 14 Jul 08:15 (B-ticket site)', done: false, bookBy: '2027-06-15' },
  { id: 'c16', text: 'Book Tre Cime toll road slot for 17 Jul (~30 days ahead)', done: false, bookBy: '2027-06-20' },
  { id: 'c17', text: 'Book Villa del Balbianello for Fri 23 Jul', done: false, bookBy: '2027-06-30' },
  { id: 'c1', text: 'Get International Driving Permit at AA Singapore (walk-in, ~1 hour)', done: false, bookBy: '2027-06-30' },
  { id: 'c7', text: 'Buy Swiss Half Fare Card (CHF 150) in SBB Mobile, starting 24 Jul', done: false, bookBy: '2027-07-10' },
];

/** Earlier default wording, so untouched saved items pick up the new text and dates. */
export const CHECKLIST_LEGACY_TEXT: Record<string, string> = {
  c1: 'Apply for International Driving Permit (IDP) for Bolzano 6-day car rental',
  c2: 'Book Hero Splurge stays early: Ortisei 4★ spa hotel (half-board) & Varenna lakefront boutique',
  c3: 'Reserve Bolzano station rental car (16–22 Jul, automatic + full CDW)',
  c4: 'Pre-book Lago di Braies parking & Tre Cime toll slot (17 Jul)',
  c5: 'Reserve Colosseum, Accademia, Villa del Balbianello & Nessun Dorma app queue',
  c6: 'Book advance rail tickets for Rome to Florence and Milan to Zermatt via Brig (60–90d out)',
  c7: 'Buy Swiss Half Fare Card (CHF 150) & load into SBB Mobile app',
  c10: 'Book Cathay Pacific return flight (30 Jul ZRH 13:30 → HKG → SIN)',
  c11: 'Book central Rome (Monti/Centro) & in-village Cinque Terre (Monterosso/Vernazza) stays',
  c12: 'Book Day 3 Tuscany winery tour, Day 13 Como wooden boat & Day 16 Findeln lunch (Chez Vrony / Findlerhof)',
};

/** Default ids that existed before booking dates were added (c8/c9 were migrated out earlier). */
export const CHECKLIST_LEGACY_IDS = Object.keys(CHECKLIST_LEGACY_TEXT);
