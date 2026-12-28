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
      tip: 'Switch plans above for the Tuscany Val d’Orcia & Chianti winery tour (adds ~S$210 for two).',
    };
  }
  if (day.day === 12 && swaps.verona) {
    return {
      ...day,
      title: 'Bolzano to Lake Como via Verona',
      morning: [
        { kind: 'travel', mode: 'car', route: { from: 'Ortisei', to: 'Bolzano' }, duration: '45m' },
        { kind: 'activity', time: '09:00', lead: 'Drop car at Bolzano', detail: 'Return it at the station', places: ['Bolzano Railway Station'] },
        { kind: 'travel', mode: 'train', route: { from: 'Bolzano', to: 'Verona Porta Nuova' }, service: 'Direct train south', duration: '1h 30m' },
      ],
      afternoon: [
        { kind: 'activity', lead: '3-hour Verona stopover', detail: 'Store bags (~€6/bag), then the Arena, Piazza delle Erbe & lunch', places: ['Verona Arena, Italy', 'Piazza delle Erbe, Verona'] },
        { kind: 'travel', mode: 'train', route: { from: 'Verona', to: 'Varenna-Esino', via: 'Milano Centrale' }, duration: '~3h', price: '€35 pp from Bolzano' },
      ],
      evening: [
        { kind: 'activity', lead: 'Varenna waterfront sunset', detail: 'Check in & stroll Passeggiata degli Innamorati', places: ['Varenna, Lake Como'] },
      ],
      tip: 'Verona sits directly on your rail line with no detour. Switch plans above to go straight to Varenna.',
    };
  }
  if (day.day === 15 && swaps.gornergrat) {
    return {
      ...day,
      title: 'Gornergrat & Riffelsee reflection',
      morning: [
        { kind: 'travel', mode: 'train', route: { from: 'Zermatt', to: 'Gornergrat' }, service: 'Gornergrat Bahn cogwheel railway', price: 'CHF 66 with Half Fare' },
        { kind: 'activity', lead: 'Gornergrat summit (3,089m)', detail: 'Panorama of 29 four-thousand-meter peaks', places: ['Gornergrat, Zermatt'] },
      ],
      afternoon: [
        { kind: 'activity', lead: 'Hike down to Riffelsee', detail: 'Iconic Matterhorn lake reflection, then ride back down', places: ['Riffelsee, Zermatt'] },
      ],
      tip: 'Take the 12-minute shuttle up from Täsch early. Switch plans above for the free Zmutt walk instead.',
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
      tip: 'Switch plans above to Schilthorn to save ~S$210 for two.',
    };
  }
  return day;
}
