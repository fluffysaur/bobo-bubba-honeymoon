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
      // Ticks come from storage, wording from the app, so copy edits still show.
      return (JSON.parse(saved) as ChecklistItem[]).map(item => ({
        ...item,
        ...CHECKLIST_DEFAULT.find(d => d.id === item.id),
        done: item.done,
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
  schilthornSwap: boolean;
}

export function computeBudgetSgd({
  pax,
  hotelTier,
  diningTier,
  swissPass,
  schilthornSwap,
}: BudgetInputs): BudgetBreakdown {
  const flightsSgd = 1930 * pax;
  const hotelPerNightSgd: Record<HotelTier, number> = {
    gateway: 185,
    hybrid: 225,
    boutique: 320,
  };
  const hotelSgd = Math.round(19 * hotelPerNightSgd[hotelTier]);
  const diningPerDaySgd: Record<DiningTier, number> = {
    supermarket: 28,
    balanced: 50,
    splurge: 85,
  };
  const diningSgd = Math.round(20 * diningPerDaySgd[diningTier] * pax);
  const itRailSgd = (14 + 28 + 22 + 55 + 35 + 15 + 32.5) * pax * EUR_TO_SGD;
  const carSgd = 390 * EUR_TO_SGD;
  const swissChf = swissPass === 'halffare' ? (150 + 144) * pax : (439 + 24) * pax;
  const transportSgd = Math.round(itRailSgd + carSgd + swissChf * CHF_TO_SGD);
  const itSightSgd = 180 * pax * EUR_TO_SGD;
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
