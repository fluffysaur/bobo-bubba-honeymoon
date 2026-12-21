export type TabId = 'plan' | 'map' | 'transit' | 'prep';

export type RegionId = 'italy' | 'dolomites' | 'swiss';

export type PaxCount = 1 | 2;

export type HotelTier = 'gateway' | 'hybrid' | 'boutique';

export type DiningTier = 'supermarket' | 'balanced' | 'splurge';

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

export interface BulletItem {
  lead: string;
  detail?: string;
}

export interface DayPlan {
  day: number;
  date: string;
  stopId: StopId;
  legTo: StopId | null;
  isMove: boolean;
  title: string;
  transport: string;
  morning: BulletItem[];
  afternoon: BulletItem[];
  evening: BulletItem[];
  tip: string;
  places: string[];
}

export interface TransportLeg {
  day: string;
  route: string;
  mode: string;
  duration: string;
  costEur: number;
  costChf: number;
  isGroupCost?: boolean;
  note: string;
}

export interface ChecklistItem {
  id: string;
  text: string;
  cat: string;
  done: boolean;
}

export interface SwapOptions {
  bologna: boolean;
  verona: boolean;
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
