import { CHECKLIST_DEFAULT } from '../data/checklist';
import type {
  BudgetBreakdown,
  ChecklistItem,
  DiningTier,
  ExcursionOptions,
  HotelTier,
  PassComparison,
  SwissPassStrategy,
} from '../types/itinerary';

export const CHECKLIST_STORAGE_KEY = 'it_ch_checklist_v5';
export const EUR_TO_SGD = 1.5;
export const CHF_TO_SGD = 1.62;
const PAX = 2;

interface StoredChecklistV2 {
  version: 2;
  items: ChecklistItem[];
}

function cloneDefaultChecklist(): ChecklistItem[] {
  return CHECKLIST_DEFAULT.map(item => ({ ...item }));
}

export function loadChecklist(): ChecklistItem[] {
  try {
    const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
    if (!saved) return cloneDefaultChecklist();

    const parsed: unknown = JSON.parse(saved);

    // New editable checklist format
    if (
      parsed &&
      typeof parsed === 'object' &&
      !Array.isArray(parsed) &&
      (parsed as StoredChecklistV2).version === 2 &&
      Array.isArray((parsed as StoredChecklistV2).items)
    ) {
      return (parsed as StoredChecklistV2).items
        .filter(
          (item): item is ChecklistItem =>
            Boolean(item) &&
            typeof item.id === 'string' &&
            typeof item.text === 'string',
        )
        .map(item => ({
          id: item.id,
          text: item.text,
          done: Boolean(item.done),
        }));
    }

    // Legacy array format: preserve existing ticks onto current defaults (dropping migrated c8/c9).
    if (Array.isArray(parsed)) {
      const doneById = new Map<string, boolean>();
      for (const entry of parsed) {
        if (entry && typeof entry === 'object' && typeof entry.id === 'string') {
          doneById.set(entry.id, Boolean(entry.done));
        }
      }
      return CHECKLIST_DEFAULT.map(item => ({
        ...item,
        done: doneById.get(item.id) ?? item.done,
      }));
    }
  } catch {
    // Ignore storage read/parse errors and fall back to defaults.
  }
  return cloneDefaultChecklist();
}

export function saveChecklist(items: ChecklistItem[]): boolean {
  try {
    const payload: StoredChecklistV2 = { version: 2, items };
    localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(payload));
    return true;
  } catch {
    return false;
  }
}

export function resetChecklist(): ChecklistItem[] {
  return cloneDefaultChecklist();
}

export interface BudgetInputs {
  hotelTier: HotelTier;
  diningTier: DiningTier;
  swissPass: SwissPassStrategy;
  bolognaSwap: boolean;
  schilthornSwap: boolean;
}

export function computeBudgetSgd({
  hotelTier,
  diningTier,
  swissPass,
  bolognaSwap,
  schilthornSwap,
}: BudgetInputs): BudgetBreakdown {
  // SQ 366 SIN->FCO (S$620.60 pp, booked) + CX ZRH->HKG->SIN (CHF 817.75 pp, planned)
  const flightsSgd = Math.round((620.6 + 817.75 * CHF_TO_SGD) * PAX);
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
  const diningSgd = Math.round(20 * diningPerDaySgd[diningTier] * PAX);
  const itRailSgd = (28 + 22 + 55 + 35 + 15 + 32.5) * PAX * EUR_TO_SGD;
  const romeTaxiSgd = 55 * EUR_TO_SGD;
  const carSgd = 490 * EUR_TO_SGD;
  const swissChf = swissPass === 'halffare' ? (150 + 144) * PAX : (439 + 24) * PAX;
  const transportSgd = Math.round(
    itRailSgd + romeTaxiSgd + carSgd + swissChf * CHF_TO_SGD,
  );
  // Day 3 Tuscany winery tour (+€100 pp net) vs Uffizi + Bologna fast train (+€25 pp);
  // Day 13 classic Lake Como wooden boat tour (+€95 pp).
  const tuscanyDayEur = bolognaSwap ? 25 : 100;
  const comoBoatEur = 95;
  const itSightSgd = (180 + tuscanyDayEur + comoBoatEur) * PAX * EUR_TO_SGD;
  const jungfrauChf = schilthornSwap ? 54 : swissPass === 'halffare' ? 127.4 : 186.1;
  const chSightChf = (66 + jungfrauChf) * PAX;
  const excursionsSgd = Math.round(itSightSgd + chSightChf * CHF_TO_SGD);
  const total = flightsSgd + hotelSgd + diningSgd + transportSgd + excursionsSgd;
  return { flightsSgd, hotelSgd, diningSgd, transportSgd, excursionsSgd, total };
}

export function computeSwissPassComparison(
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

  const hfTotal = Math.round(hfPerPerson * PAX);
  const stpTotal = Math.round(stpPerPerson * PAX);
  const ptpTotal = Math.round(ptpPerPerson * PAX);

  const winner = hfTotal <= stpTotal ? 'Half Fare Card' : '8-Day Swiss Travel Pass';
  const savings = Math.abs(stpTotal - hfTotal);

  return { hfTotal, stpTotal, ptpTotal, winner, savings };
}
