import {
  CHECKLIST_DEFAULT,
  CHECKLIST_LEGACY_IDS,
  CHECKLIST_LEGACY_TEXT,
} from '../data/checklist';
import type {
  BudgetBreakdown,
  ChecklistItem,
  DiningTier,
  ExcursionOptions,
  HotelTier,
  PassComparison,
  StopId,
  SwissPassStrategy,
} from '../types/itinerary';

export const CHECKLIST_STORAGE_KEY = 'it_ch_checklist_v5';
// Mid-market rates, 28 Dec 2026 (exchange-rates.org).
export const EUR_TO_SGD = 1.39;
export const CHF_TO_SGD = 1.506;
const PAX = 2;

interface StoredChecklistV2 {
  version: 2;
  items: ChecklistItem[];
}

interface StoredChecklistV3 {
  version: 3;
  items: ChecklistItem[];
  /** Default ids already offered, so deleted defaults stay deleted. */
  seen: string[];
}

const DEFAULT_BY_ID = new Map(CHECKLIST_DEFAULT.map(item => [item.id, item]));

function cloneDefaultChecklist(): ChecklistItem[] {
  return CHECKLIST_DEFAULT.map(item => ({ ...item }));
}

function isChecklistItem(item: unknown): item is ChecklistItem {
  return (
    Boolean(item) &&
    typeof (item as ChecklistItem).id === 'string' &&
    typeof (item as ChecklistItem).text === 'string'
  );
}

/** Keep the user's ticks and edits; refresh open default wording they never changed and attach booking dates. */
function mergeWithDefaults(stored: ChecklistItem[], seen: string[]): ChecklistItem[] {
  const merged = stored.map(item => {
    const def = DEFAULT_BY_ID.get(item.id);
    const untouched = item.text === CHECKLIST_LEGACY_TEXT[item.id];
    return {
      id: item.id,
      text: def && untouched && !item.done ? def.text : item.text,
      done: Boolean(item.done),
      ...(def?.bookBy ? { bookBy: def.bookBy } : {}),
    };
  });
  const present = new Set([...seen, ...merged.map(item => item.id)]);
  for (const def of CHECKLIST_DEFAULT) {
    if (!present.has(def.id)) merged.push({ ...def });
  }
  return merged;
}

export function loadChecklist(): ChecklistItem[] {
  try {
    const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
    if (!saved) return cloneDefaultChecklist();

    const parsed: unknown = JSON.parse(saved);

    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      const stored = parsed as Partial<StoredChecklistV3 | StoredChecklistV2> & {
        seen?: unknown;
      };
      if ((stored.version === 2 || stored.version === 3) && Array.isArray(stored.items)) {
        const seen =
          stored.version === 3 && Array.isArray(stored.seen)
            ? stored.seen.filter((id: unknown): id is string => typeof id === 'string')
            : CHECKLIST_LEGACY_IDS;
        return mergeWithDefaults(stored.items.filter(isChecklistItem), seen);
      }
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
    const payload: StoredChecklistV3 = {
      version: 3,
      items,
      seen: [...DEFAULT_BY_ID.keys()],
    };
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
  gornergrat: boolean;
  schilthornSwap: boolean;
}

interface HotelRate {
  nights: number;
  currency: 'EUR' | 'CHF';
  standard: number;
  splurge?: number;
}

// Per room per night, July 2027 estimates from Dec 2026 listings (none are quotes).
// Splurge: Ortisei 4★ spa half-board (Hotel Grones €240–250 pp) and Varenna lakefront (July avg ~US$430).
export const HOTEL_RATES: Partial<Record<StopId, HotelRate>> = {
  rome: { nights: 1, currency: 'EUR', standard: 220 },
  florence: { nights: 2, currency: 'EUR', standard: 220 },
  cinqueterre: { nights: 2, currency: 'EUR', standard: 230 },
  cortina: { nights: 3, currency: 'EUR', standard: 160 }, // Dobbiaco base
  ortisei: { nights: 3, currency: 'EUR', standard: 220, splurge: 500 },
  como: { nights: 2, currency: 'EUR', standard: 240, splurge: 420 },
  zermatt: { nights: 3, currency: 'CHF', standard: 145 }, // Täsch base, ~US$160
  lauterbrunnen: { nights: 3, currency: 'CHF', standard: 240 },
};

// Per person per day, lunch + dinner + coffee (breakfast in the room rate).
export const DINING_PER_DAY: Record<DiningTier, { eur: number; chf: number }> = {
  lean: { eur: 35, chf: 45 },
  comfort: { eur: 45, chf: 60 },
  restaurants: { eur: 70, chf: 90 },
};
const ITALY_DAYS = 13;
const SWISS_DAYS = 6.5;
const HALF_BOARD_DINNER_EUR = 30;
// Fixed allowance for souvenirs and gifts for family and friends.
const SOUVENIRS_SGD = 500;
export const BUDGET_TARGET_SGD = 16000;

export function computeBudgetSgd({
  hotelTier,
  diningTier,
  swissPass,
  bolognaSwap,
  gornergrat,
  schilthornSwap,
}: BudgetInputs): BudgetBreakdown {
  // SQ 366 SIN->FCO (S$620.60 pp, booked) + CX ZRH->HKG->SIN (CHF 817.75 pp, fare to confirm)
  const flightsSgd = Math.round((620.6 + 817.75 * CHF_TO_SGD) * PAX);

  let hotelSgd = 0;
  for (const rate of Object.values(HOTEL_RATES)) {
    if (!rate) continue;
    const nightly = hotelTier === 'splurge' ? (rate.splurge ?? rate.standard) : rate.standard;
    hotelSgd += nightly * rate.nights * (rate.currency === 'EUR' ? EUR_TO_SGD : CHF_TO_SGD);
  }
  hotelSgd = Math.round(hotelSgd);

  // Half-board covers the 3 Ortisei dinners on the splurge stay.
  const dining = DINING_PER_DAY[diningTier];
  const hbDinnersEur = hotelTier === 'splurge' ? HALF_BOARD_DINNER_EUR * 3 * PAX : 0;
  const diningSgd = Math.round(
    (dining.eur * ITALY_DAYS * PAX - hbDinnersEur) * EUR_TO_SGD +
      dining.chf * SWISS_DAYS * PAX * CHF_TO_SGD,
  );

  // Italy rail pp: Rome–Florence 28, Florence–Cinque Terre 22, to Bolzano 55, to Varenna 35,
  // Varenna–Domodossola 15, Cinque Terre train card 35 (high season).
  const itRailEur = (28 + 22 + 55 + 35 + 15 + 35) * PAX;
  const romeTaxiEur = 55;
  // 6-day automatic + full cover at Bolzano station (~£72–100/day in Dec 2026) plus fuel.
  const carEur = 770;
  // Half Fare: card + half-fare rail, Mürren lift and Täsch–Zermatt shuttles. 8-Day Pass covers them.
  const swissChf =
    swissPass === 'halffare' ? (150 + 144) * PAX + 35 : (439 + 24) * PAX;
  const transportSgd = Math.round(
    (itRailEur + romeTaxiEur + carEur) * EUR_TO_SGD + swissChf * CHF_TO_SGD,
  );

  // Italy sights pp: Colosseum, Accademia, Balbianello, Seceda & Siusi lifts (~€180);
  // Day 3 Uffizi + Bologna train (€25) or winery tour (€100); Como public ferry (€20);
  // Tre Cime toll €40 per car.
  const tuscanyDayEur = bolognaSwap ? 25 : 100;
  const comoFerryEur = 20;
  const itSightEur = (180 + tuscanyDayEur + comoFerryEur) * PAX + 40;
  // Swiss lifts pp: Gornergrat CHF 66 half fare, Schilthorn CHF 57.50 half fare (2027),
  // Jungfraujoch CHF 127.40 half fare / 186.10 with the pass, Blauherd CHF 19.50.
  const summitChf = schilthornSwap ? 57.5 : swissPass === 'halffare' ? 127.4 : 186.1;
  const chSightChf = ((gornergrat ? 66 : 0) + summitChf + 19.5) * PAX;
  const excursionsSgd = Math.round(itSightEur * EUR_TO_SGD + chSightChf * CHF_TO_SGD);

  const souvenirsSgd = SOUVENIRS_SGD;

  const total =
    flightsSgd + hotelSgd + diningSgd + transportSgd + excursionsSgd + souvenirsSgd;
  return {
    flightsSgd,
    hotelSgd,
    diningSgd,
    transportSgd,
    excursionsSgd,
    souvenirsSgd,
    total,
  };
}

export function computeSwissPassComparison(
  excursions: ExcursionOptions,
): PassComparison {
  const baseRailFull = 200;
  const mountainFull =
    (excursions.gornergrat ? 132 : 0) +
    (excursions.schilthorn ? 115 : 0) +
    (excursions.jungfrau ? 234.8 : 0) +
    (excursions.lucerne ? 88 : 0);

  const hfPerPerson = 150 + baseRailFull * 0.5 + mountainFull * 0.5;
  const stpMountain =
    (excursions.gornergrat ? 66 : 0) +
    (excursions.schilthorn ? 57.5 : 0) +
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
