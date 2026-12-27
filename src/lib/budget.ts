import { CHECKLIST_DEFAULT } from '../data/checklist';
import type {
  BudgetBreakdown,
  ChecklistItem,
  DiningTier,
  ExcursionOptions,
  HotelTier,
  PassComparison,
  PaxCount,
  SwissPassStrategy,
} from '../types/itinerary';

export const CHECKLIST_STORAGE_KEY = 'it_ch_checklist_v5';
export const EUR_TO_SGD = 1.5;
export const CHF_TO_SGD = 1.62;

export function loadChecklist(): ChecklistItem[] {
  try {
    const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
    if (saved) {
      // Ticks come from storage, wording & new items come from the app.
      const doneById = new Map(
        (JSON.parse(saved) as ChecklistItem[]).map(item => [item.id, item.done]),
      );
      return CHECKLIST_DEFAULT.map(item => ({
        ...item,
        done: doneById.get(item.id) ?? item.done,
      }));
    }
  } catch {
    // Ignore storage read/parse errors and fall back to defaults.
  }
  return CHECKLIST_DEFAULT.map(item => ({ ...item }));
}

export function saveChecklist(items: ChecklistItem[]): void {
  try {
    localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage write errors (e.g. private browsing quota).
  }
}

export interface BudgetInputs {
  pax: PaxCount;
  hotelTier: HotelTier;
  diningTier: DiningTier;
  swissPass: SwissPassStrategy;
  bolognaSwap: boolean;
  schilthornSwap: boolean;
}

export function computeBudgetSgd({
  pax,
  hotelTier,
  diningTier,
  swissPass,
  bolognaSwap,
  schilthornSwap,
}: BudgetInputs): BudgetBreakdown {
  // SQ 366 SIN->FCO (S$620.60 pp, booked) + CX ZRH->HKG->SIN (CHF 817.75 pp, planned)
  const flightsSgd = Math.round((620.6 + 817.75 * CHF_TO_SGD) * pax);
  const hotelPerNightSgd: Record<HotelTier, number> = {
    midrange: 215,
    hero: 247,
    boutique: 325,
  };
  const hotelSgd = Math.round(19 * hotelPerNightSgd[hotelTier]);
  const diningPerDaySgd: Record<DiningTier, number> = {
    lean: 30,
    hybrid: 38,
    splurge: 75,
  };
  const diningSgd = Math.round(20 * diningPerDaySgd[diningTier] * pax);
  const itRailSgd = (28 + 22 + 55 + 35 + 15 + 32.5) * pax * EUR_TO_SGD;
  const romeTaxiSgd = 55 * EUR_TO_SGD;
  const carSgd = 490 * EUR_TO_SGD;
  const swissChf = swissPass === 'halffare' ? (150 + 144) * pax : (439 + 24) * pax;
  const transportSgd = Math.round(
    itRailSgd + romeTaxiSgd + carSgd + swissChf * CHF_TO_SGD,
  );
  // Day 3 Tuscany winery tour (+€100 pp net) vs Uffizi + Bologna fast train (+€25 pp);
  // Day 13 classic Lake Como wooden boat tour (+€95 pp).
  const tuscanyDayEur = bolognaSwap ? 25 : 100;
  const comoBoatEur = 95;
  const itSightSgd = (180 + tuscanyDayEur + comoBoatEur) * pax * EUR_TO_SGD;
  const jungfrauChf = schilthornSwap ? 54 : swissPass === 'halffare' ? 127.4 : 186.1;
  const chSightChf = (66 + jungfrauChf) * pax;
  const excursionsSgd = Math.round(itSightSgd + chSightChf * CHF_TO_SGD);
  const total = flightsSgd + hotelSgd + diningSgd + transportSgd + excursionsSgd;
  return { flightsSgd, hotelSgd, diningSgd, transportSgd, excursionsSgd, total };
}

export function computeSwissPassComparison(
  pax: PaxCount,
  excursions: ExcursionOptions,
): PassComparison {
  const baseRailFull = 200;
  const mountainFull =
    (excursions.gornergrat ? 132 : 0) +
    (excursions.schilthorn ? 108 : 0) +
    (excursions.jungfrau ? 234.8 : 0) +
    (excursions.lucerne ? 88 : 0);

  const hfPerPerson = 150 + baseRailFull * 0.5 + mountainFull * 0.5;
  const stpMountain =
    (excursions.gornergrat ? 66 : 0) +
    (excursions.schilthorn ? 54 : 0) +
    (excursions.jungfrau ? 176.1 : 0);
  const stpPerPerson = 439 + stpMountain;
  const ptpPerPerson = baseRailFull + mountainFull;

  const hfTotal = Math.round(hfPerPerson * pax);
  const stpTotal = Math.round(stpPerPerson * pax);
  const ptpTotal = Math.round(ptpPerPerson * pax);

  const winner = hfTotal <= stpTotal ? 'Half Fare Card' : '8-Day Swiss Travel Pass';
  const savings = Math.abs(stpTotal - hfTotal);

  return { hfTotal, stpTotal, ptpTotal, winner, savings };
}
