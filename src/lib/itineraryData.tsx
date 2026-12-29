import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { NotionItinerary } from '../../api/itinerary';
import { DAY_ALTS, DAYS } from '../data/days';
import { FOOD } from '../data/food';
import type { FoodByDay } from '../data/food';
import { STOPS } from '../data/stops';
import { TRANSPORT_LEGS } from '../data/transport';
import type { DayAlt, DayPlan, Stop, TransportLeg } from '../types/itinerary';

export interface ItineraryData {
  stops: Stop[];
  days: DayPlan[];
  dayAlts: DayAlt[];
  transport: TransportLeg[];
  food: FoodByDay;
}

export const STATIC_ITINERARY: ItineraryData = {
  stops: STOPS,
  days: DAYS,
  dayAlts: DAY_ALTS,
  transport: TRANSPORT_LEGS,
  food: FOOD,
};

const CACHE_KEY = 'itinerary_notion_v1';
const STATIC_STOP_BY_ID = new Map(STOPS.map(s => [s.id, s]));

/**
 * Turn the Notion payload into app data. Each part that is missing or broken
 * falls back to the copy in `src/data/`, so a bad edit in Notion can't blank the app.
 */
function fromNotion(payload: unknown): ItineraryData | null {
  if (!payload || typeof payload !== 'object') return null;
  const data = payload as Partial<NotionItinerary>;

  let stops = STATIC_ITINERARY.stops;
  if (Array.isArray(data.stops)) {
    const merged = data.stops.flatMap(s => {
      const base = STATIC_STOP_BY_ID.get(s?.id);
      if (!base || !Number.isFinite(s.lat) || !Number.isFinite(s.lng)) return [];
      return [{ ...base, ...s, color: base.color, img: base.img }];
    });
    if (merged.length >= 2) stops = merged;
  }
  const stopIds = new Set(stops.map(s => s.id));

  let days = STATIC_ITINERARY.days;
  if (Array.isArray(data.days)) {
    const valid = data.days.filter(
      d =>
        d &&
        Number.isInteger(d.day) &&
        stopIds.has(d.stopId) &&
        Array.isArray(d.morning) &&
        Array.isArray(d.afternoon) &&
        Array.isArray(d.evening),
    );
    // Day numbers must run 1..n for paging and the day picker.
    const continuous = valid.every((d, i) => d.day === i + 1);
    if (valid.length > 0 && continuous) days = valid;
  }

  const dayAlts = Array.isArray(data.dayAlts) ? data.dayAlts : STATIC_ITINERARY.dayAlts;

  const transport =
    Array.isArray(data.transport) && data.transport.length > 0
      ? data.transport.filter(t => t && Array.isArray(t.route))
      : STATIC_ITINERARY.transport;

  const food =
    data.food && typeof data.food === 'object' && Object.keys(data.food).length > 0
      ? data.food
      : STATIC_ITINERARY.food;

  return { stops, days, dayAlts, transport, food };
}

function loadCached(): ItineraryData {
  try {
    const saved = localStorage.getItem(CACHE_KEY);
    if (saved) return fromNotion(JSON.parse(saved)) ?? STATIC_ITINERARY;
  } catch {
    // Ignore storage errors and use the bundled itinerary.
  }
  return STATIC_ITINERARY;
}

const ItineraryContext = createContext<ItineraryData>(STATIC_ITINERARY);

export function ItineraryProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<ItineraryData>(loadCached);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/itinerary', { signal: controller.signal })
      .then(res => (res.ok ? res.json() : null))
      .then((payload: unknown) => {
        const next = payload ? fromNotion(payload) : null;
        if (!next) return;
        setData(next);
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
        } catch {
          // Storage full or blocked: the app still shows the fresh data.
        }
      })
      .catch(() => {
        // Offline, local dev without the function, or Notion down: keep what we have.
      });
    return () => controller.abort();
  }, []);

  return <ItineraryContext.Provider value={data}>{children}</ItineraryContext.Provider>;
}

export function useItinerary(): ItineraryData {
  return useContext(ItineraryContext);
}
