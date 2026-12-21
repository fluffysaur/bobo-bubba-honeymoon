import type { DayPlan, SwapOptions } from '../types/itinerary';

export function gmapsUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function getEffectiveDay(day: DayPlan, swaps: SwapOptions): DayPlan {
  const copy: DayPlan = { ...day };
  if (day.day === 3 && swaps.bologna) {
    copy.title = 'Uffizi Gallery + Bologna Food Afternoon';
    copy.transport = 'Frecciarossa Florence → Bologna (37m · ~€20 return)';
    copy.morning = [
      { lead: '08:15 Uffizi Gallery', detail: 'Early timed entry in Florence' },
      { lead: 'Mercato Centrale lunch', detail: 'Quick bite near Firenze SMN station' },
    ];
    copy.afternoon = [
      { lead: '37m fast train to Bologna', detail: 'Stroll Piazza Maggiore & UNESCO porticoes' },
      { lead: 'Quadrilatero food market', detail: 'Historic delis, mortadella & aperitivo' },
    ];
    copy.evening = [
      { lead: 'Bolognese dinner', detail: 'Tortellini in brodo or tagliatelle al ragù, then train back' },
    ];
    copy.places = ['Uffizi Gallery, Florence', 'Piazza Maggiore, Bologna', 'Quadrilatero, Bologna'];
  }
  if (day.day === 12 && !swaps.verona) {
    copy.title = 'Bolzano (Drop Car) → Direct to Lake Como';
    copy.afternoon = [
      { lead: 'Direct via Milano Centrale', detail: 'Trenord train up to Varenna-Esino (1h 04m)' },
      { lead: 'Full afternoon by the lake', detail: 'Extra time to relax in Varenna' },
    ];
    copy.tip = 'Toggle the Verona stopover below if you want a 3-hour lunch & Arena walk on the way.';
    copy.places = ['Bolzano Railway Station', 'Varenna, Lake Como'];
  }
  if (day.day === 19 && !swaps.schilthorn) {
    copy.title = 'Jungfraujoch & Lake Brienz';
    copy.transport = 'Eiger Express / Jungfrau Railway (~CHF 117 + CHF 10 res. w/ Half Fare)';
    copy.morning = [
      { lead: 'Ascend to Jungfraujoch (3,454m)', detail: 'Top of Europe · Aletsch Glacier & Ice Palace' },
    ];
    copy.tip = 'Toggle Schilthorn below to save ~S$225 for two people.';
  }
  return copy;
}
