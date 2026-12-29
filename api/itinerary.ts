// Vercel function: reads the itinerary from the Notion databases on the "Honeymoon" page
// and returns it in the app's shapes. The Notion key stays on the server (NOTION_TOKEN).
import type {
  ActivityItem,
  DayAlt,
  DayPlan,
  StopId,
  SwapCondition,
  TimelineItem,
  TransportLeg,
  TravelItem,
  TravelMode,
} from '../src/types/itinerary';
import type { FoodPick, MealKind } from '../src/data/food';

declare const process: { env: Record<string, string | undefined> };

const NOTION_VERSION = '2025-09-03';

// Data source ids are not secrets: they do nothing without the integration key.
const SOURCES = {
  stays: process.env.NOTION_STAYS_SOURCE ?? '445c02b4-6fe8-810b-aab6-000b99f83ad3',
  days: process.env.NOTION_DAYS_SOURCE ?? '445c02b4-6fe8-81c5-aba1-000b8305119f',
  plan: process.env.NOTION_PLAN_SOURCE ?? '445c02b4-6fe8-8170-878e-000b78f79394',
  food: process.env.NOTION_FOOD_SOURCE ?? '445c02b4-6fe8-81c1-9660-000bbc7388ab',
  transport: process.env.NOTION_TRANSPORT_SOURCE ?? '445c02b4-6fe8-814a-a340-000b74ca07de',
};

/** Stay fields the app reads from Notion. Colour and photo stay in code, keyed by `id`. */
export interface NotionStay {
  id: StopId;
  name: string;
  short: string;
  country: 'IT' | 'CH';
  lat: number;
  lng: number;
  nights: number;
  dates: string;
  num: number;
  tag: string;
  mapQ: string;
}

export interface NotionItinerary {
  stops: NotionStay[];
  days: DayPlan[];
  dayAlts: DayAlt[];
  transport: TransportLeg[];
  food: Partial<Record<number, FoodPick[]>>;
  fetchedAt: string;
}

/* ---------- Notion property readers ---------- */

type Props = Record<string, any>;
interface NotionPage {
  id: string;
  properties: Props;
}

function text(p: Props, name: string): string {
  const prop = p[name];
  if (!prop) return '';
  const parts = prop.type === 'title' ? prop.title : prop.rich_text;
  return Array.isArray(parts) ? parts.map((t: { plain_text?: string }) => t.plain_text ?? '').join('').trim() : '';
}
function num(p: Props, name: string): number | null {
  const v = p[name]?.number;
  return typeof v === 'number' ? v : null;
}
function select(p: Props, name: string): string {
  return p[name]?.select?.name ?? '';
}
function check(p: Props, name: string): boolean {
  return p[name]?.checkbox === true;
}
function relation(p: Props, name: string): string[] {
  const rel = p[name]?.relation;
  return Array.isArray(rel) ? rel.map((r: { id: string }) => r.id) : [];
}
function opt(value: string): string | undefined {
  return value === '' ? undefined : value;
}

const MODES: Record<string, TravelMode> = {
  Train: 'train',
  Bus: 'bus',
  Car: 'car',
  Ferry: 'ferry',
  'Cable car': 'cablecar',
};

const DAY_CONDITIONS: Record<string, SwapCondition> = {
  'Bologna swap': { swap: 'bologna', value: true },
  'Verona stopover': { swap: 'verona', value: true },
  Gornergrat: { swap: 'gornergrat', value: true },
  Jungfraujoch: { swap: 'schilthorn', value: false },
};

const FOOD_CONDITIONS: Record<string, SwapCondition> = {
  'Bologna swap': { swap: 'bologna', value: true },
  'Tuscany tour': { swap: 'bologna', value: false },
  Schilthorn: { swap: 'schilthorn', value: true },
};

const MEALS = new Set<MealKind>(['Lunch', 'Dinner', 'Snack', 'Coffee', 'Aperitivo', 'Gelato']);

/* ---------- Notion API ---------- */

async function queryAll(token: string, dataSourceId: string): Promise<NotionPage[]> {
  const pages: NotionPage[] = [];
  let cursor: string | undefined;
  do {
    const body: Record<string, unknown> = { page_size: 100 };
    if (cursor) body.start_cursor = cursor;
    let res: Response | null = null;
    for (let attempt = 0; attempt < 3; attempt++) {
      res = await fetch(`https://api.notion.com/v1/data_sources/${dataSourceId}/query`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Notion-Version': NOTION_VERSION,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });
      if (res.status !== 429) break;
      const wait = Number(res.headers.get('retry-after') ?? '1');
      await new Promise(r => setTimeout(r, Math.min(wait, 5) * 1000));
    }
    if (!res || !res.ok) {
      throw new Error(`Notion query failed (${res?.status ?? 'no response'})`);
    }
    const json = (await res.json()) as {
      results: NotionPage[];
      has_more: boolean;
      next_cursor: string | null;
    };
    pages.push(...json.results);
    cursor = json.has_more && json.next_cursor ? json.next_cursor : undefined;
  } while (cursor);
  return pages;
}

/* ---------- Mapping ---------- */

function toTimelineItem(p: Props): TimelineItem {
  const time = opt(text(p, 'Time'));
  if (select(p, 'Type') === 'Travel') {
    const from = text(p, 'From');
    const to = text(p, 'To');
    const via = opt(text(p, 'Via'));
    const item: TravelItem = {
      kind: 'travel',
      mode: MODES[select(p, 'Mode')] ?? 'train',
      route: from && to ? { from, to, ...(via ? { via } : {}) } : { label: text(p, 'Item') },
    };
    if (time) item.time = time;
    const extras: Array<[keyof TravelItem, string]> = [
      ['service', 'Service'],
      ['duration', 'Duration'],
      ['price', 'Price'],
      ['note', 'Note'],
    ];
    for (const [key, name] of extras) {
      const v = opt(text(p, name));
      if (v) (item as unknown as Record<string, string>)[key] = v;
    }
    return item;
  }
  const item: ActivityItem = { kind: 'activity', lead: text(p, 'Item') };
  if (time) item.time = time;
  const detail = opt(text(p, 'Detail'));
  if (detail) item.detail = detail;
  const places = text(p, 'Places')
    .split(';')
    .map(s => s.trim())
    .filter(Boolean);
  if (places.length) item.places = places;
  return item;
}

function byOrder<T extends { order: number }>(a: T, b: T): number {
  return a.order - b.order;
}

export function buildItinerary(raw: {
  stays: NotionPage[];
  days: NotionPage[];
  plan: NotionPage[];
  food: NotionPage[];
  transport: NotionPage[];
}): NotionItinerary {
  const stayKeyByPage = new Map<string, StopId>();
  const stops: NotionStay[] = [];
  for (const page of raw.stays) {
    const p = page.properties;
    const id = text(p, 'Key') as StopId;
    const lat = num(p, 'Lat');
    const lng = num(p, 'Lng');
    if (!id || lat === null || lng === null) continue;
    stayKeyByPage.set(page.id, id);
    stops.push({
      id,
      name: text(p, 'Name'),
      short: text(p, 'Short name') || text(p, 'Name'),
      country: select(p, 'Country') === 'Switzerland' ? 'CH' : 'IT',
      lat,
      lng,
      nights: num(p, 'Nights') ?? 0,
      dates: text(p, 'Dates'),
      num: num(p, 'Order') ?? 99,
      tag: text(p, 'Highlights'),
      mapQ: text(p, 'Maps search') || text(p, 'Name'),
    });
  }
  stops.sort((a, b) => a.num - b.num);

  // Plan items grouped by the Days page they belong to.
  type Slot = 'morning' | 'afternoon' | 'evening';
  const SLOTS: Record<string, Slot> = { Morning: 'morning', Afternoon: 'afternoon', Evening: 'evening' };
  const itemsByDayPage = new Map<string, Record<Slot, Array<{ order: number; item: TimelineItem }>>>();
  for (const page of raw.plan) {
    const p = page.properties;
    const dayPage = relation(p, 'Day')[0];
    const slot = SLOTS[select(p, 'Part')];
    if (!dayPage || !slot || !text(p, 'Item')) continue;
    if (!itemsByDayPage.has(dayPage)) {
      itemsByDayPage.set(dayPage, { morning: [], afternoon: [], evening: [] });
    }
    itemsByDayPage.get(dayPage)![slot].push({ order: num(p, 'Order') ?? 99, item: toTimelineItem(p) });
  }
  const slotItems = (dayPage: string, slot: Slot): TimelineItem[] =>
    (itemsByDayPage.get(dayPage)?.[slot] ?? []).sort(byOrder).map(e => e.item);

  const days: DayPlan[] = [];
  const dayAlts: DayAlt[] = [];
  const dayNumByPage = new Map<string, number>();
  for (const page of raw.days) {
    const p = page.properties;
    const day = num(p, 'Day');
    const stopId = stayKeyByPage.get(relation(p, 'Stay')[0] ?? '');
    if (day === null) continue;
    const showWhen = select(p, 'Show when');
    if (showWhen) {
      const when = DAY_CONDITIONS[showWhen];
      if (!when) continue;
      const alt: DayAlt = { day, when, title: text(p, 'Title'), tip: text(p, 'Tip') };
      for (const slot of ['morning', 'afternoon', 'evening'] as const) {
        const items = slotItems(page.id, slot);
        if (items.length) alt[slot] = items;
      }
      dayAlts.push(alt);
      continue;
    }
    if (!stopId) continue;
    dayNumByPage.set(page.id, day);
    const isMove = check(p, 'Move day');
    days.push({
      day,
      date: text(p, 'Date'),
      stopId,
      legTo: isMove ? stopId : null,
      isMove,
      title: text(p, 'Title'),
      morning: slotItems(page.id, 'morning'),
      afternoon: slotItems(page.id, 'afternoon'),
      evening: slotItems(page.id, 'evening'),
      tip: text(p, 'Tip'),
    });
  }
  days.sort((a, b) => a.day - b.day);

  const foodEntries: Array<{ day: number; order: number; pick: FoodPick }> = [];
  for (const page of raw.food) {
    const p = page.properties;
    const day = dayNumByPage.get(relation(p, 'Day')[0] ?? '');
    const meal = select(p, 'Meal') as MealKind;
    const name = text(p, 'Name');
    if (day === undefined || !MEALS.has(meal) || !name) continue;
    const pick: FoodPick = {
      meal,
      name,
      note: text(p, 'Note'),
      price: text(p, 'Price'),
      mapQ: text(p, 'Maps search') || name,
    };
    if (check(p, 'Splurge')) pick.splurge = true;
    const when = FOOD_CONDITIONS[select(p, 'Show when')];
    if (when) pick.when = when;
    foodEntries.push({ day, order: num(p, 'Order') ?? 99, pick });
  }
  const food: Partial<Record<number, FoodPick[]>> = {};
  for (const entry of foodEntries.sort(byOrder)) {
    (food[entry.day] ??= []).push(entry.pick);
  }

  const transport = raw.transport
    .map(page => {
      const p = page.properties;
      const isGroupCost = check(p, 'Shared cost');
      const leg: TransportLeg = {
        day: text(p, 'Day'),
        route: text(p, 'Route')
          .split('→')
          .map(s => s.trim())
          .filter(Boolean),
        mode: MODES[select(p, 'Mode')] ?? 'train',
        service: text(p, 'Service'),
        duration: text(p, 'Duration'),
        costEur: num(p, 'EUR') ?? 0,
        costChf: num(p, 'CHF') ?? 0,
        note: text(p, 'Note'),
        ...(isGroupCost ? { isGroupCost } : {}),
      };
      return { order: num(p, 'Order') ?? 99, leg };
    })
    .filter(e => e.leg.route.length > 0)
    .sort(byOrder)
    .map(e => e.leg);

  return { stops, days, dayAlts, transport, food, fetchedAt: new Date().toISOString() };
}

export async function GET(): Promise<Response> {
  const token = process.env.NOTION_TOKEN;
  if (!token) {
    return Response.json({ error: 'NOTION_TOKEN is not set' }, { status: 503 });
  }
  try {
    const [stays, days, plan, food, transport] = await Promise.all([
      queryAll(token, SOURCES.stays),
      queryAll(token, SOURCES.days),
      queryAll(token, SOURCES.plan),
      queryAll(token, SOURCES.food),
      queryAll(token, SOURCES.transport),
    ]);
    const itinerary = buildItinerary({ stays, days, plan, food, transport });
    return Response.json(itinerary, {
      headers: {
        // Edits in Notion show within about a minute; the CDN serves the last copy meanwhile.
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=600',
      },
    });
  } catch (err) {
    return Response.json(
      { error: err instanceof Error ? err.message : 'Notion request failed' },
      { status: 502 },
    );
  }
}
