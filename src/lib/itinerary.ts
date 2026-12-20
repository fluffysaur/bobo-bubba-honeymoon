import type { DayPlan, SwapOptions } from '../types/itinerary';

export function gmapsUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function getEffectiveDay(day: DayPlan, swaps: SwapOptions): DayPlan {
  const copy: DayPlan = { ...day };
  if (day.day === 3 && swaps.bologna) {
    copy.title = 'Florence Uffizi + Bologna Food Afternoon (Swap)';
    copy.transport = 'Frecciarossa Florence → Bologna (37m · ~€20 return)';
    copy.morning = '08:15 Uffizi Gallery slot in Florence, then quick lunch at Mercato Centrale.';
    copy.afternoon = '37-min fast train to Bologna: stroll Piazza Maggiore, Quadrilatero food market, and UNESCO porticoes.';
    copy.evening = 'Tortellini in brodo or tagliatelle al ragù in Bologna, then quick train back to Florence.';
    copy.places = ['Uffizi Gallery, Florence', 'Piazza Maggiore, Bologna', 'Quadrilatero, Bologna'];
  }
  if (day.day === 12 && !swaps.verona) {
    copy.title = 'Ortisei → Bolzano (Drop Car) → Direct to Lake Como';
    copy.afternoon = 'Connect straight at Milano Centrale onto the Trenord train up to Varenna-Esino (1h 04m) for a full afternoon by the lake.';
    copy.tip = 'Toggle the Verona stopover below if you want a 3-hour lunch & Arena walk on the way.';
    copy.places = ['Bolzano Railway Station', 'Varenna, Lake Como'];
  }
  if (day.day === 19 && !swaps.schilthorn) {
    copy.title = 'Jungfrau Region · Jungfraujoch & Lake Brienz';
    copy.transport = 'Eiger Express / Jungfrau Railway (~CHF 117 + CHF 10 res. w/ Half Fare)';
    copy.morning = 'Ascend to Jungfraujoch – Top of Europe (3,454m) for the Aletsch Glacier & Ice Palace.';
    copy.tip = 'Toggle Schilthorn below to save ~S$225 for two people.';
  }
  return copy;
}
