import type { DayPlan } from '../types/itinerary';

export const DAYS: DayPlan[] = [
  {
    day: 1, date: '11 Jul', stopId: 'rome', legTo: null, isMove: false,
    title: 'Rome: Pantheon, Trevi & Trastevere',
    morning: [
      { kind: 'activity', lead: 'Land at Rome Fiumicino' },
      { kind: 'travel', mode: 'train', route: { from: 'Fiumicino Airport', to: 'Roma Termini' }, service: 'Leonardo Express', duration: '32m', price: '€14 pp' },
      { kind: 'activity', lead: 'Drop bags near Termini', detail: 'Check in or store luggage at station-area B&B' },
    ],
    afternoon: [
      { kind: 'activity', lead: 'Historic center loop', detail: 'Pantheon (€5), Piazza Navona, then Trevi Fountain', places: ['Pantheon, Rome', 'Trevi Fountain, Rome'] },
      { kind: 'activity', lead: 'Spanish Steps & gelato', detail: 'Easy pace after the overnight flight' },
    ],
    evening: [
      { kind: 'activity', lead: 'Trastevere sunset dinner', detail: 'Cacio e pepe & carbonara in the backstreets', places: ['Trastevere, Rome'] },
      { kind: 'activity', lead: 'Carrefour Express', detail: 'Grab fruit & water for tomorrow’s early start' },
    ],
    tip: 'Staying just 1 night saves hotel budget while still letting you experience Rome at golden hour.',
  },
  {
    day: 2, date: '12 Jul', stopId: 'florence', legTo: 'florence', isMove: true,
    title: 'Colosseum, then Florence highlights',
    morning: [
      { kind: 'activity', time: '08:30', lead: 'Colosseum & Roman Forum', detail: 'Pre-booked timed entry before the heat', places: ['Colosseum, Rome'] },
      { kind: 'travel', mode: 'train', route: { from: 'Roma Termini', to: 'Firenze SMN' }, service: 'Frecciarossa or Italo', duration: '1h 25m', price: '€15–35 pp', note: 'Late morning, after grabbing bags near Termini' },
    ],
    afternoon: [
      { kind: 'activity', lead: 'Duomo & Ponte Vecchio', detail: 'Drop bags and walk the historic core', places: ['Duomo di Firenze'] },
      { kind: 'activity', time: '17:00', lead: 'Accademia Gallery', detail: 'Quieter late slot for Michelangelo’s David' },
    ],
    evening: [
      { kind: 'activity', lead: 'Piazzale Michelangelo sunset', detail: 'Picnic with Esselunga wine & focaccia', places: ['Piazzale Michelangelo, Florence'] },
      { kind: 'activity', lead: 'Bistecca alla fiorentina', detail: 'Classic Florentine dinner nearby' },
    ],
    tip: 'Doing Florence city highlights today frees up all of Day 3 for your Tuscany day trip.',
  },
  {
    day: 3, date: '13 Jul', stopId: 'florence', legTo: null, isMove: false,
    title: 'Tuscany day trip to Siena & San Gimignano',
    morning: [
      { kind: 'travel', mode: 'bus', route: { from: 'Florence', to: 'Siena' }, service: 'Autolinee Toscane bus or regional train', duration: '~1h 15m each way', price: '~€20 pp' },
      { kind: 'activity', lead: 'Piazza del Campo & Cathedral', detail: 'Explore Siena’s striped Duomo and backstreets', places: ['Piazza del Campo, Siena'] },
    ],
    afternoon: [
      { kind: 'activity', lead: 'Hilltop San Gimignano', detail: 'Medieval towers & gelato at Piazza della Cisterna', places: ['San Gimignano, Italy'] },
      { kind: 'activity', lead: 'Optional winery tour', detail: 'Or swap for a Chianti / Val d’Orcia small-group tour', places: ['Val d Orcia, Tuscany'] },
    ],
    evening: [
      { kind: 'activity', lead: 'Return to Florence', detail: 'Relaxed dinner in Oltrarno / Santo Spirito' },
    ],
    tip: 'Want a Val d’Orcia cypress-hills & winery tour instead of public buses? Small-group tours from Florence run ~€100–140 pp.',
  },
  {
    day: 4, date: '14 Jul', stopId: 'cinqueterre', legTo: 'cinqueterre', isMove: true,
    title: 'Florence to Cinque Terre via Pisa',
    morning: [
      { kind: 'travel', mode: 'train', route: { from: 'Florence', to: 'Cinque Terre', via: 'Pisa & La Spezia' }, service: 'Trenitalia Regional', duration: '~2h 30m', price: '€18–26 pp', note: 'Store luggage at Pisa Centrale station' },
      { kind: 'activity', lead: '2h Leaning Tower stopover', detail: 'Walk Piazza dei Miracoli without detouring', places: ['Leaning Tower of Pisa'] },
    ],
    afternoon: [
      { kind: 'activity', lead: 'Continue to Cinque Terre', detail: 'Base in Levanto (4m from Monterosso, ~40% cheaper) or Monterosso', places: ['Levanto, Italy', 'Monterosso al Mare'] },
      { kind: 'activity', lead: 'Settle by the coast', detail: 'Beach dip or village stroll' },
    ],
    evening: [
      { kind: 'activity', lead: 'Ligurian seafood dinner', detail: 'Grilled prawns & trofie al pesto at sunset' },
    ],
    tip: 'Levanto is on the exact same Cinque Terre Express rail line with flat beaches and much better apartment rates.',
  },
  {
    day: 5, date: '15 Jul', stopId: 'cinqueterre', legTo: null, isMove: false,
    title: 'Cinque Terre coastal trail & Manarola',
    morning: [
      { kind: 'travel', mode: 'train', route: { label: 'Cinque Terre Treno MS Card' }, service: 'Village trains, plus ferry', price: '~€32.50 per day' },
      { kind: 'activity', time: '07:30', lead: 'Sentiero Azzurro hike', detail: 'Monterosso to Vernazza before midday heat' },
      { kind: 'activity', lead: 'Vernazza harbor break', detail: 'Coffee & focaccia by the water', places: ['Vernazza, Italy'] },
    ],
    afternoon: [
      { kind: 'activity', lead: 'Village hop by train & ferry', detail: 'Corniglia, Manarola, and Riomaggiore', places: ['Riomaggiore, Italy'] },
      { kind: 'activity', lead: 'Swim at Manarola harbor', detail: 'Cool off off the rocky cove' },
    ],
    evening: [
      { kind: 'activity', lead: 'Nessun Dorma aperitivo', detail: 'Cliffside sunset in Manarola (join virtual queue in app)', places: ['Nessun Dorma, Manarola'] },
    ],
    tip: 'Buying a 1-day Treno Card on Day 5 + single €5 hops on Day 4 saves ~€15 pp vs a 2-day card.',
  },
  {
    day: 6, date: '16 Jul', stopId: 'cortina', legTo: 'cortina', isMove: true,
    title: 'Cinque Terre to the East Dolomites via Bolzano',
    morning: [
      { kind: 'travel', mode: 'train', route: { from: 'Cinque Terre', to: 'Bolzano', via: 'Milan & Verona' }, duration: '~5h 45m', price: '€55 pp', note: 'Take an early train north' },
    ],
    afternoon: [
      { kind: 'activity', lead: 'Pick up 6-day rental car', detail: 'Compact car at Bolzano station (~€55/day)', places: ['Bolzano Railway Station'] },
      { kind: 'travel', mode: 'car', route: { from: 'Bolzano', to: 'Cortina / Dobbiaco' }, service: 'Great Dolomites Road', duration: '2h 15m' },
      { kind: 'activity', lead: 'Lago di Carezza', detail: 'On the scenic drive east', places: ['Lago di Carezza'] },
    ],
    evening: [
      { kind: 'activity', lead: 'Check into East Dolomites', detail: 'Cook in or grab South Tyrolean dinner', places: ["Cortina d'Ampezzo, Italy"] },
    ],
    tip: 'Bring your International Driving Permit (IDP) for Bolzano pickup.',
  },
  {
    day: 7, date: '17 Jul', stopId: 'cortina', legTo: null, isMove: false,
    title: 'Lago di Braies & Tre Cime di Lavaredo',
    morning: [
      { kind: 'activity', time: '07:00', lead: 'Leave for Lago di Braies', detail: 'Arrive before 09:00 access controls' },
      { kind: 'activity', lead: '1-hr emerald lake loop', detail: 'Quiet reflections before tour buses', places: ['Lago di Braies, Italy'] },
    ],
    afternoon: [
      { kind: 'travel', mode: 'car', route: { from: 'Lago di Braies', to: 'Rifugio Auronzo' }, service: 'Tre Cime toll road', price: '~€30–40 toll' },
      { kind: 'activity', lead: '10 km Tre Cime loop hike', detail: 'Classic Dolomites amphitheater views from Rifugio Auronzo', places: ['Tre Cime di Lavaredo', 'Rifugio Auronzo, Tre Cime'] },
    ],
    evening: [
      { kind: 'activity', lead: 'Relaxed base dinner', detail: 'Rest legs back at your East Dolomites apartment' },
    ],
    tip: 'Pre-book Lago di Braies parking and the Tre Cime toll slot online as soon as summer dates open.',
  },
  {
    day: 8, date: '18 Jul', stopId: 'cortina', legTo: null, isMove: false,
    title: 'Lago di Sorapis or Cinque Torri',
    morning: [
      { kind: 'travel', mode: 'car', route: { label: 'Rental car to the trailhead' }, duration: '20–25m' },
      { kind: 'activity', time: '07:30', lead: 'Lago di Sorapis hike', detail: '12 km round trip to milky-turquoise glacial lake', places: ['Lago di Sorapis, Italy'] },
      { kind: 'activity', lead: 'Easier option: Cinque Torri', detail: 'Chairlift (€25 pp) + WWI open-air museum', places: ['Cinque Torri, Cortina'] },
    ],
    afternoon: [
      { kind: 'activity', lead: 'Cortina Corso Italia', detail: 'Coffee, strudel, or scenic Passo Tre Croci drive', places: ['Passo Tre Croci'] },
    ],
    evening: [
      { kind: 'activity', lead: 'Final night in East Dolomites', detail: 'Pack for tomorrow’s mountain-pass drive' },
    ],
    tip: 'Start Lago di Sorapis by 07:30. The trail has narrow ledges and gets busy by mid-morning.',
  },
  {
    day: 9, date: '19 Jul', stopId: 'ortisei', legTo: 'ortisei', isMove: true,
    title: 'Over Passo Giau & Passo Gardena to Ortisei',
    morning: [
      { kind: 'travel', mode: 'car', route: { from: 'Cortina', to: 'Ortisei', via: 'Passo Giau & Passo Gardena' }, service: 'Scenic drive across high passes', duration: '~2h 15m' },
      { kind: 'activity', lead: 'Passo Giau (2,236m)', detail: 'Panoramic photo stops along the hairpin climb', places: ['Passo Giau, Italy'] },
    ],
    afternoon: [
      { kind: 'activity', lead: 'Cross Alta Badia & Passo Gardena', detail: 'Drop into Val Gardena', places: ['Passo Gardena, Italy'] },
      { kind: 'activity', lead: 'Check into Ortisei apartment', detail: 'Mountain-view base for the next 3 nights' },
    ],
    evening: [
      { kind: 'activity', lead: 'Ortisei pedestrian center', detail: 'Evening stroll & grocery run at Despar/Coop', places: ['Ortisei, Val Gardena'] },
    ],
    tip: 'Refuel in the valleys, because mountain pass petrol stations are rare.',
  },
  {
    day: 10, date: '20 Jul', stopId: 'ortisei', legTo: null, isMove: false,
    title: 'Seceda ridgeline & Val di Funes',
    morning: [
      { kind: 'travel', time: '08:30', mode: 'cablecar', route: { from: 'Ortisei', to: 'Seceda' }, service: 'First lift up to 2,519m', price: '~€74 return', note: 'Beat the clouds to the jagged Odle peaks' },
      { kind: 'activity', lead: 'Ridge walk & rifugio coffee', detail: 'Easy panoramic loop along the crest', places: ['Seceda Cable Car, Ortisei'] },
    ],
    afternoon: [
      { kind: 'travel', mode: 'car', route: { from: 'Ortisei', to: 'Val di Funes' }, duration: '40m' },
      { kind: 'activity', lead: 'Val di Funes viewpoints', detail: 'San Giovanni in Ranui & Santa Maddalena', places: ['Chiesa di San Giovanni in Ranui', 'Santa Maddalena, Val di Funes'] },
    ],
    evening: [
      { kind: 'activity', lead: 'Balcony dinner in Ortisei', detail: 'Cook in with sunset views over Val Gardena' },
    ],
    tip: 'Book Seceda cable car online for a timed slot and small early-bird discount.',
  },
  {
    day: 11, date: '21 Jul', stopId: 'ortisei', legTo: null, isMove: false,
    title: 'Alpe di Siusi & Passo Sella',
    morning: [
      { kind: 'travel', mode: 'cablecar', route: { from: 'Ortisei', to: 'Alpe di Siusi' }, service: 'Mont Sëuc Gondola', price: '~€27 return' },
      { kind: 'activity', lead: 'Alpe di Siusi meadows', detail: 'Effortless walks across Europe’s largest alpine meadow', places: ['Alpe di Siusi, Italy'] },
    ],
    afternoon: [
      { kind: 'activity', lead: 'Passo Sella scenic loop', detail: 'Short drive beneath the Sassolungo massif, or spa/rest', places: ['Passo Sella, Italy'] },
    ],
    evening: [
      { kind: 'activity', lead: 'Pack for Bolzano car drop-off', detail: 'Early 45m drive tomorrow morning' },
    ],
    tip: 'Alpe di Siusi closes to private cars 09:00–17:00, so the Ortisei gondola is the stress-free way up.',
  },
  {
    day: 12, date: '22 Jul', stopId: 'como', legTo: 'como', isMove: true,
    title: 'Bolzano to Lake Como via Verona',
    morning: [
      { kind: 'travel', mode: 'car', route: { from: 'Ortisei', to: 'Bolzano' }, duration: '45m' },
      { kind: 'activity', time: '09:00', lead: 'Drop car at Bolzano', detail: 'Return it at the station' },
      { kind: 'travel', mode: 'train', route: { from: 'Bolzano', to: 'Verona Porta Nuova' }, service: 'Direct train south', duration: '1h 30m' },
    ],
    afternoon: [
      { kind: 'activity', lead: '3-hour Verona stopover', detail: 'Store bags (~€6/bag), then the Arena, Piazza delle Erbe & lunch', places: ['Verona Arena, Italy', 'Piazza delle Erbe, Verona'] },
      { kind: 'travel', mode: 'train', route: { from: 'Verona', to: 'Varenna-Esino', via: 'Milano Centrale' }, duration: '~3h', price: '€35 pp from Bolzano' },
    ],
    evening: [
      { kind: 'activity', lead: 'Varenna waterfront sunset', detail: 'Passeggiata degli Innamorati & Castello di Vezio', places: ['Varenna, Lake Como'] },
    ],
    tip: 'Verona sits directly on your rail line from Bolzano to Milan, so there is no detour. Switch plans above if you prefer going straight to Lake Como.',
  },
  {
    day: 13, date: '23 Jul', stopId: 'como', legTo: null, isMove: false,
    title: 'Villa del Balbianello & Bellagio',
    morning: [
      { kind: 'travel', mode: 'ferry', route: { label: 'Mid-Lake Ferry Day Pass' }, price: '~€18 pp' },
      { kind: 'activity', lead: 'Morning ferry to Lenno', detail: 'Villa del Balbianello gardens & villa (pre-book ahead)', places: ['Villa del Balbianello, Lenno'] },
    ],
    afternoon: [
      { kind: 'activity', lead: 'Ferry across to Bellagio', detail: 'Villa Melzi gardens, lakeside lanes & lunch', places: ['Bellagio, Lake Como'] },
    ],
    evening: [
      { kind: 'activity', lead: 'Return ferry to Varenna', detail: 'Golden-hour waterfront aperitivo', places: ['Villa Monastero, Varenna'] },
    ],
    tip: 'Villa del Balbianello is usually closed on Mondays and Wednesdays. Book 30 days ahead.',
  },
  {
    day: 14, date: '24 Jul', stopId: 'zermatt', legTo: 'zermatt', isMove: true,
    title: 'Lake Como to Zermatt via Brig',
    morning: [
      { kind: 'travel', mode: 'train', route: { from: 'Varenna', to: 'Zermatt', via: 'Milano Centrale & Brig' }, service: 'Trenord, EuroCity, then MGB', duration: '~5h 15m', price: '~CHF 58 with Half Fare' },
      { kind: 'activity', lead: 'Lakeside train to Milan', detail: 'Morning Trenord to Milano Centrale' },
      { kind: 'activity', lead: 'EuroCity via Simplon Tunnel', detail: 'Cross into Switzerland at Brig' },
    ],
    afternoon: [
      { kind: 'activity', lead: 'Matterhorn Gotthard Bahn', detail: 'Scenic climb into car-free Zermatt', places: ['Zermatt Railway Station'] },
    ],
    evening: [
      { kind: 'activity', lead: 'Check into Matterhorn-view studio', detail: 'Stock up at Migros/Coop & stroll Bahnhofstrasse', places: ['Kirchbrücke Matterhorn Viewpoint, Zermatt'] },
    ],
    tip: 'Skipping St. Moritz saves a 1-night hotel move and ~S$280 in panoramic seat reservations.',
  },
  {
    day: 15, date: '25 Jul', stopId: 'zermatt', legTo: null, isMove: false,
    title: 'Gornergrat & Riffelsee reflection',
    morning: [
      { kind: 'travel', mode: 'train', route: { from: 'Zermatt', to: 'Gornergrat' }, service: 'Gornergrat Bahn cogwheel railway', price: 'CHF 66 with Half Fare' },
      { kind: 'activity', lead: 'Gornergrat summit (3,089m)', detail: 'Panorama of 29 four-thousand-meter peaks', places: ['Gornergrat, Zermatt'] },
    ],
    afternoon: [
      { kind: 'activity', lead: 'Hike down to Riffelsee', detail: 'Iconic Matterhorn lake reflection, then ride back down', places: ['Riffelsee, Zermatt'] },
    ],
    evening: [
      { kind: 'activity', lead: 'Dinner with Matterhorn views', detail: 'Cook in or splurge on Swiss fondue' },
    ],
    tip: 'Check live Matterhorn webcams at 07:00 before heading up.',
  },
  {
    day: 16, date: '26 Jul', stopId: 'zermatt', legTo: null, isMove: false,
    title: '5-Lakes Walk & old Zermatt',
    morning: [
      { kind: 'travel', mode: 'cablecar', route: { from: 'Zermatt', to: 'Blauherd', via: 'Sunnegga' }, service: 'Funicular, then lift', price: 'CHF 30 with Half Fare' },
      { kind: 'activity', lead: 'Five Lakes Trail (5-Seenweg)', detail: 'Easy 2.5-hr walk from Blauherd', places: ['Blauherd, Zermatt'] },
      { kind: 'activity', lead: 'Stellisee reflection stop', detail: 'Best morning mirror shot of the Matterhorn', places: ['Stellisee, Zermatt'] },
    ],
    afternoon: [
      { kind: 'activity', lead: 'Historic wooden Hinterdorf', detail: 'Relax in old village lanes or visit Gorner Gorge' },
    ],
    evening: [
      { kind: 'activity', lead: 'Final evening in Zermatt', detail: 'Easy pace before tomorrow’s move to Lauterbrunnen' },
    ],
    tip: 'Having 3 nights in Zermatt gives you a weather buffer so you don’t miss a clear Matterhorn morning.',
  },
  {
    day: 17, date: '27 Jul', stopId: 'lauterbrunnen', legTo: 'lauterbrunnen', isMove: true,
    title: 'Zermatt to Lauterbrunnen',
    morning: [
      { kind: 'travel', mode: 'train', route: { from: 'Zermatt', to: 'Lauterbrunnen', via: 'Visp, Spiez & Interlaken Ost' }, service: 'SBB through the Lötschberg Base Tunnel', duration: '~2h 55m', price: 'CHF 36 with Half Fare' },
    ],
    afternoon: [
      { kind: 'activity', lead: 'Check into waterfall-view base', detail: '3 nights in one place, so no more packing' },
      { kind: 'activity', lead: 'Staubbach & Trümmelbach Falls', detail: 'Easy valley walk right from the village', places: ['Staubbach Falls, Lauterbrunnen', 'Trümmelbach Falls, Lauterbrunnen'] },
    ],
    evening: [
      { kind: 'activity', lead: 'Lauterbrunnen Coop run', detail: 'Stock up for 3 days of mountain picnics & dinners' },
    ],
    tip: '3 nights in one base eliminates all remaining hotel moves before your flight home.',
  },
  {
    day: 18, date: '28 Jul', stopId: 'lauterbrunnen', legTo: null, isMove: false,
    title: 'Mürren, Gimmelwald & panorama walk',
    morning: [
      { kind: 'travel', mode: 'cablecar', route: { from: 'Lauterbrunnen', to: 'Mürren', via: 'Grütschalp' }, service: 'Cable car, then cliffside mountain railway', price: '~CHF 12 with Half Fare' },
      { kind: 'activity', lead: 'Explore car-free Mürren', places: ['Mürren, Switzerland'] },
      { kind: 'activity', lead: 'Walk down to Gimmelwald', detail: 'Flat flower-lined alpine trail', places: ['Gimmelwald, Switzerland'] },
    ],
    afternoon: [
      { kind: 'activity', lead: 'Lake Brienz or Grindelwald First', detail: 'Optional swim/kayak at Bönigen or ridge walk', places: ['Bönigen, Lake Brienz'] },
    ],
    evening: [
      { kind: 'activity', lead: 'Quiet balcony evening', detail: 'Watch the valley walls glow at dusk' },
    ],
    tip: 'With 3 nights here, you can pick the clearest forecast day for your big summit excursion.',
  },
  {
    day: 19, date: '29 Jul', stopId: 'lauterbrunnen', legTo: null, isMove: false,
    title: 'Schilthorn Piz Gloria & Lake Brienz',
    morning: [
      { kind: 'travel', mode: 'cablecar', route: { from: 'Stechelberg', to: 'Schilthorn' }, price: 'CHF 54 with Half Fare' },
      { kind: 'activity', lead: 'Schilthorn summit (2,970m)', detail: '360° views of the Eiger, Mönch & Jungfrau at half the cost of Jungfraujoch', places: ['Schilthorn Piz Gloria, Switzerland'] },
    ],
    afternoon: [
      { kind: 'activity', lead: 'Descend via Mürren', detail: 'Head to Interlaken Ost for a turquoise Lake Brienz cruise', places: ['Iseltwald, Lake Brienz'] },
    ],
    evening: [
      { kind: 'activity', lead: 'Final Swiss evening', detail: 'Relaxed dinner in Lauterbrunnen & pack for ZRH' },
    ],
    tip: 'Switch plans above if you want to splurge on Jungfraujoch instead.',
  },
  {
    day: 20, date: '30 Jul', stopId: 'zurich', legTo: 'zurich', isMove: true,
    title: 'Lauterbrunnen to Zurich Airport',
    morning: [
      { kind: 'travel', time: '08:01', mode: 'train', route: { from: 'Lauterbrunnen', to: 'Zurich Airport', via: 'Interlaken & Bern' }, service: 'SBB', duration: '2h 43m', price: 'CHF 43.50 with Half Fare', note: 'Arrives 10:44, ~2h 45m before the flight' },
    ],
    afternoon: [
      { kind: 'activity', lead: 'VAT refunds & duty-free', detail: 'Swiss & EU stamps, last Swiss chocolate', places: ['Zurich Airport, Switzerland'] },
      { kind: 'activity', time: '13:30', lead: 'Departure to Singapore', detail: 'Direct flight home' },
    ],
    evening: [
      { kind: 'activity', lead: 'Safe flight home!', detail: '20 days across Italy & Switzerland complete' },
    ],
    tip: 'Keep the SBB Mobile app handy for instant 2-tap half-fare tickets.',
  },
];
