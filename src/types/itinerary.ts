export type TabId = 'plan' | 'transit' | 'budget' | 'prep';

export type RegionId = 'italy' | 'dolomites' | 'swiss';

export type HotelTier = 'standard' | 'splurge';

export type DiningTier = 'lean' | 'comfort' | 'restaurants';

export type SwissPassStrategy = 'halffare' | 'stp';

export type StopId =
  | 'rome'
  | 'florence'
  | 'cinqueterre'
  | 'bolzano'
  | 'cortina'
  | 'ortisei'
  | 'como'
  | 'zermatt'
  | 'lauterbrunnen'
  | 'zurich';

export interface Stop {
  id: StopId;
  name: string;
  short: string;
  country: 'IT' | 'CH';
  lat: number;
  lng: number;
  nights: number;
  dates: string;
  color: string;
  num: number;
  tag: string;
  img: string;
  mapQ: string;
}

export type LatLngTuple = [number, number];

export type RouteMode = 'rail-it' | 'car' | 'rail-ch';

export interface RouteSegment {
  from: StopId;
  to: StopId;
  via: LatLngTuple[];
  roadAlign: boolean;
  stopRoadAt?: number;
  startRoadAt?: number;
  mode: RouteMode;
  color: string;
  label: string;
}

export interface DayTrip {
  id: string;
  name: string;
  baseId: StopId;
  day: number;
  lat: number;
  lng: number;
  note: string;
  isRoad: boolean;
}

export type TravelMode = 'train' | 'bus' | 'car' | 'ferry' | 'cablecar';

export interface ActivityItem {
  kind: 'activity';
  /** Only real, fixed clock times (24h). Leave out when the time is flexible. */
  time?: string;
  lead: string;
  detail?: string;
  /** Keys of `PLACE_PHOTOS`; each also opens as a Google Maps search. */
  places?: string[];
}

export interface TravelItem {
  kind: 'travel';
  time?: string;
  mode: TravelMode;
  /** A journey between two places, or a named pass or car used all day. */
  route: { from: string; to: string; via?: string } | { label: string };
  service?: string;
  duration?: string;
  price?: string;
  note?: string;
}

export type TimelineItem = ActivityItem | TravelItem;

export interface DayPlan {
  day: number;
  date: string;
  stopId: StopId;
  legTo: StopId | null;
  isMove: boolean;
  title: string;
  morning: TimelineItem[];
  afternoon: TimelineItem[];
  evening: TimelineItem[];
  tip: string;
}

/** Which plan toggle turns an alternative day or food pick on. */
export interface SwapCondition {
  swap: keyof SwapOptions;
  value: boolean;
}

/** An alternative version of a day, shown when its toggle matches. Slots left out keep the main day's items. */
export interface DayAlt {
  day: number;
  when: SwapCondition;
  title: string;
  tip: string;
  morning?: TimelineItem[];
  afternoon?: TimelineItem[];
  evening?: TimelineItem[];
}

export interface TransportLeg {
  day: string;
  /** Places in travel order, or a single name for a loop. */
  route: string[];
  mode: TravelMode;
  service: string;
  duration: string;
  costEur: number;
  costChf: number;
  isGroupCost?: boolean;
  note: string;
}

export interface ChecklistItem {
  id: string;
  text: string;
  done: boolean;
  /** Target date to book by (ISO yyyy-mm-dd). */
  bookBy?: string;
}

export type PackingOwner = 'shared' | 'bobo' | 'bubba';

export type PackingCategory =
  | 'clothes'
  | 'alpine'
  | 'swim'
  | 'tech'
  | 'docs'
  | 'health';

export interface PackingItem {
  id: string;
  name: string;
  note?: string;
  cat: PackingCategory;
  owner: PackingOwner;
  qty: number;
  packed: boolean;
}

export type PrepView = 'menu' | 'todo' | PackingOwner;

export interface SwapOptions {
  bologna: boolean;
  verona: boolean;
  gornergrat: boolean;
  schilthorn: boolean;
}

export interface ExcursionOptions {
  gornergrat: boolean;
  schilthorn: boolean;
  jungfrau: boolean;
  lucerne: boolean;
}

export interface BudgetBreakdown {
  flightsSgd: number;
  hotelSgd: number;
  diningSgd: number;
  transportSgd: number;
  excursionsSgd: number;
  souvenirsSgd: number;
  total: number;
}

export interface PassComparison {
  hfTotal: number;
  stpTotal: number;
  ptpTotal: number;
  winner: 'Half Fare Card' | '8-Day Swiss Travel Pass';
  savings: number;
}

export interface DaySelection {
  day: number;
  shouldFly: boolean;
  openPop: boolean;
}
