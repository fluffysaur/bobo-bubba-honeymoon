import type { DayAlt, DayPlan, SwapOptions } from '../types/itinerary';

export function gmapsUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function formatNights(nights: number): string {
  return `${nights} ${nights === 1 ? 'night' : 'nights'}`;
}

export function getEffectiveDay(day: DayPlan, swaps: SwapOptions, alts: DayAlt[]): DayPlan {
  const alt = alts.find(a => a.day === day.day && swaps[a.when.swap] === a.when.value);
  if (!alt) return day;
  return {
    ...day,
    title: alt.title,
    tip: alt.tip,
    morning: alt.morning ?? day.morning,
    afternoon: alt.afternoon ?? day.afternoon,
    evening: alt.evening ?? day.evening,
  };
}
