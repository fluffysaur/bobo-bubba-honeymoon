import type { DayPlan, SwapOptions } from '../types/itinerary';

export function gmapsUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function formatNights(nights: number): string {
  return `${nights} ${nights === 1 ? 'night' : 'nights'}`;
}

export function getEffectiveDay(day: DayPlan, swaps: SwapOptions): DayPlan {
  if (day.day === 3 && swaps.bologna) {
    return {
      ...day,
      title: 'Uffizi Gallery & Bologna food afternoon',
      morning: [
        { kind: 'activity', time: '08:15', lead: 'Uffizi Gallery', detail: 'Early timed entry in Florence', places: ['Uffizi Gallery, Florence'] },
        { kind: 'activity', lead: 'Mercato Centrale lunch', detail: 'Quick bite near Firenze SMN station' },
      ],
      afternoon: [
        { kind: 'travel', mode: 'train', route: { from: 'Florence', to: 'Bologna' }, service: 'Frecciarossa', duration: '37m', price: '~€20 return' },
        { kind: 'activity', lead: 'Piazza Maggiore', detail: 'Stroll the square & UNESCO porticoes', places: ['Piazza Maggiore, Bologna'] },
        { kind: 'activity', lead: 'Quadrilatero food market', detail: 'Historic delis, mortadella & aperitivo', places: ['Quadrilatero, Bologna'] },
      ],
      evening: [
        { kind: 'activity', lead: 'Bolognese dinner', detail: 'Tortellini in brodo or tagliatelle al ragù, then train back' },
      ],
    };
  }
  if (day.day === 12 && !swaps.verona) {
    return {
      ...day,
      title: 'Bolzano straight to Lake Como',
      morning: [
        { kind: 'travel', mode: 'car', route: { from: 'Ortisei', to: 'Bolzano' }, duration: '45m' },
        { kind: 'activity', time: '09:00', lead: 'Drop car at Bolzano', detail: 'Return it at the station', places: ['Bolzano Railway Station'] },
        { kind: 'travel', mode: 'train', route: { from: 'Bolzano', to: 'Varenna-Esino', via: 'Milano Centrale' }, duration: '~4h 30m', price: '€35 pp', note: 'The last stretch from Milan is 1h 04m on Trenord' },
      ],
      afternoon: [
        { kind: 'activity', lead: 'Afternoon by the lake', detail: 'Extra time to relax in Varenna' },
      ],
      tip: 'Switch plans above if you want a 3-hour lunch & Arena walk in Verona on the way.',
    };
  }
  if (day.day === 19 && !swaps.schilthorn) {
    return {
      ...day,
      title: 'Jungfraujoch & Lake Brienz',
      morning: [
        { kind: 'travel', mode: 'train', route: { from: 'Lauterbrunnen', to: 'Jungfraujoch' }, service: 'Eiger Express or Jungfrau Railway', price: '~CHF 117 with Half Fare', note: 'Plus CHF 10 seat reservation' },
        { kind: 'activity', lead: 'Jungfraujoch (3,454m)', detail: 'Top of Europe, Aletsch Glacier & Ice Palace', places: ['Jungfraujoch, Switzerland'] },
      ],
      afternoon: [
        { kind: 'activity', lead: 'Lake Brienz cruise', detail: 'Head to Interlaken Ost for the turquoise lake', places: ['Iseltwald, Lake Brienz'] },
      ],
      tip: 'Switch plans above to Schilthorn to save ~S$225 for two people.',
    };
  }
  return day;
}
