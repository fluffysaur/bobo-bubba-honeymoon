import type { ChecklistItem } from '../types/itinerary';

export const CHECKLIST_DEFAULT: ChecklistItem[] = [
  { id: 'c1', text: 'Apply for International Driving Permit (IDP) for Bolzano 6-day car rental', cat: 'Docs', done: false },
  { id: 'c2', text: 'Book view-first apartments with kitchens in Dolomites, Zermatt & Lauterbrunnen early', cat: 'Hotels', done: false },
  { id: 'c3', text: 'Reserve Bolzano station rental car (16–22 Jul, automatic)', cat: 'Booking', done: false },
  { id: 'c4', text: 'Pre-book Lago di Braies parking & Tre Cime toll slot (17 Jul)', cat: 'Booking', done: false },
  { id: 'c5', text: 'Reserve Colosseum, Uffizi, Accademia & Villa del Balbianello', cat: 'Booking', done: false },
  { id: 'c6', text: 'Book advance rail tickets for Rome to Florence and Milan to Zermatt via Brig (60–90d out)', cat: 'Booking', done: false },
  { id: 'c7', text: 'Buy Swiss Half Fare Card (CHF 150) & load into SBB Mobile app', cat: 'Passes', done: false },
  { id: 'c8', text: 'Pack light layers + rain shell (Rome 35°C vs Alps 0–10°C)', cat: 'Packing', done: false },
  { id: 'c9', text: 'Pack broken-in hiking shoes + Type J (CH) / Type L (IT) adapters', cat: 'Packing', done: false },
];
