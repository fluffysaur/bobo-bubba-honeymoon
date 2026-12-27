import type { DayPlan } from '../types/itinerary';

export const DAYS: DayPlan[] = [
  {
    day: 1, date: '11 Jul', stopId: 'rome', legTo: null, isMove: false,
    title: 'Rome: Pantheon, Trevi & Trastevere',
    morning: [
      { kind: 'activity', time: '08:05', lead: 'Land at Rome Fiumicino (SQ 366)' },
      { kind: 'travel', mode: 'car', route: { from: 'Fiumicino Airport', to: 'Central Rome' }, service: 'Official fixed-rate taxi', duration: '~45m', price: '€55 total' },
      { kind: 'activity', lead: 'Drop bags in Monti / Centro', detail: 'Check in or store luggage at central boutique hotel' },
    ],
    afternoon: [
      { kind: 'activity', lead: 'Historic center loop', detail: 'Pantheon (€5), Piazza Navona, then Trevi Fountain', places: ['Pantheon, Rome', 'Trevi Fountain, Rome'] },
      { kind: 'activity', lead: 'Spanish Steps & gelato', detail: 'Easy pace after the overnight flight' },
    ],
    evening: [
      { kind: 'activity', lead: 'Trastevere sunset dinner', detail: 'Cacio e pepe, carbonara & Roman wine in the backstreets', places: ['Trastevere, Rome'] },
    ],
    tip: 'Taking the fixed-rate €55 FCO taxi straight to a central Monti/Centro boutique hotel turns Day 1 into a smooth, effortless honeymoon arrival.',
  },
  {
    day: 2, date: '12 Jul', stopId: 'florence', legTo: 'florence', isMove: true,
    title: 'Colosseum, then Florence highlights',
    morning: [
      { kind: 'activity', time: '08:30', lead: 'Colosseum & Roman Forum', detail: 'Pre-booked timed entry before the heat', places: ['Colosseum, Rome'] },
      { kind: 'travel', mode: 'train', route: { from: 'Roma Termini', to: 'Firenze SMN' }, service: 'Frecciarossa or Italo', duration: '1h 25m', price: '€15–35 pp', note: 'Late morning, after a short hop to Termini' },
    ],
    afternoon: [
      { kind: 'activity', lead: 'Duomo & Ponte Vecchio', detail: 'Drop bags in Oltrarno / Centro and walk the historic core', places: ['Duomo di Firenze'] },
      { kind: 'activity', time: '17:00', lead: 'Accademia Gallery', detail: 'Quieter late slot for Michelangelo’s David' },
    ],
    evening: [
      { kind: 'activity', lead: 'Piazzale Michelangelo sunset', detail: 'Golden-hour aperitivo overlooking Florence', places: ['Piazzale Michelangelo, Florence'] },
      { kind: 'activity', lead: 'Bistecca alla fiorentina', detail: 'Classic Florentine dinner nearby' },
    ],
    tip: 'Doing Florence city highlights today frees up all of Day 3 for your Tuscany day trip.',
  },
  {
    day: 3, date: '13 Jul', stopId: 'florence', legTo: null, isMove: false,
    title: 'Tuscany Val d’Orcia & Chianti winery tour',
    morning: [
      { kind: 'travel', mode: 'bus', route: { from: 'Florence', to: 'Tuscany Countryside' }, service: 'Small-group winery tour', duration: 'Full day', price: '~€120 pp' },
      { kind: 'activity', lead: 'Siena & Val d’Orcia cypress hills', detail: 'Piazza del Campo & scenic Tuscan countryside stops', places: ['Val d Orcia, Tuscany', 'Piazza del Campo, Siena'] },
    ],
    afternoon: [
      { kind: 'activity', lead: 'Estate winery tasting & farmhouse lunch', detail: 'Chianti / Brunello pairings overlooking the vineyards' },
      { kind: 'activity', lead: 'Hilltop San Gimignano', detail: 'Medieval towers & gelato at Piazza della Cisterna', places: ['San Gimignano, Italy'] },
    ],
    evening: [
      { kind: 'activity', lead: 'Return to Florence', detail: 'Relaxed dinner in Oltrarno / Santo Spirito' },
    ],
    tip: 'Switch plans above to Uffizi & Bologna if you prefer a foodie city afternoon instead (saves ~S$225 for two).',
  },
  {
    day: 4, date: '14 Jul', stopId: 'cinqueterre', legTo: 'cinqueterre', isMove: true,
    title: 'Florence to Cinque Terre via Pisa',
    morning: [
      { kind: 'travel', mode: 'train', route: { from: 'Florence', to: 'Cinque Terre', via: 'Pisa & La Spezia' }, service: 'Trenitalia Regional', duration: '~2h 30m', price: '€18–26 pp', note: 'Store luggage at Pisa Centrale station' },
      { kind: 'activity', lead: '2h Leaning Tower stopover', detail: 'Walk Piazza dei Miracoli without detouring', places: ['Leaning Tower of Pisa'] },
    ],
    afternoon: [
      { kind: 'activity', lead: 'Check in inside Cinque Terre', detail: 'Stay right in Monterosso al Mare or Vernazza for quiet evenings after day-trippers leave', places: ['Monterosso al Mare', 'Vernazza, Italy'] },
      { kind: 'activity', lead: 'Settle by the coast', detail: 'Beach dip or harbor stroll' },
    ],
    evening: [
      { kind: 'activity', lead: 'Ligurian seafood dinner', detail: 'Grilled prawns & trofie al pesto at sunset' },
    ],
    tip: 'Staying inside Monterosso or Vernazza lets you enjoy sunrise and golden hour in the villages without commuting.',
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
      { kind: 'activity', lead: 'Pick up 6-day automatic car', detail: 'Automatic w/ full CDW at Bolzano station (~€490 total incl. fuel/tolls)', places: ['Bolzano Railway Station'] },
      { kind: 'travel', mode: 'car', route: { from: 'Bolzano', to: 'Cortina / Dobbiaco' }, service: 'Great Dolomites Road', duration: '2h 15m' },
      { kind: 'activity', lead: 'Lago di Carezza', detail: 'On the scenic drive east', places: ['Lago di Carezza'] },
    ],
    evening: [
      { kind: 'activity', lead: 'Check into East Dolomites', detail: 'Settle in & enjoy a hearty South Tyrolean dinner out', places: ["Cortina d'Ampezzo, Italy"] },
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
      { kind: 'activity', lead: 'South Tyrolean dinner', detail: 'Casunziei, speck & mountain wine after a big hiking day' },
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
      { kind: 'activity', lead: 'Check into Ortisei 4★ spa hotel', detail: 'Hero splurge stay (3N) with alpine wellness & half-board dinners' },
    ],
    evening: [
      { kind: 'activity', lead: 'Ortisei stroll & half-board dinner', detail: 'Pedestrian center walk, then a 4-course Ladin dinner at the hotel', places: ['Ortisei, Val Gardena'] },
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
      { kind: 'activity', lead: 'Spa soak & half-board dinner', detail: 'Heated infinity pool sunset & 4-course dinner included at your hotel' },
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
      { kind: 'activity', lead: 'Passo Sella & alpine spa afternoon', detail: 'Short scenic loop beneath Sassolungo, then unwind in the hotel sauna & pool', places: ['Passo Sella, Italy'] },
    ],
    evening: [
      { kind: 'activity', lead: 'Final Ortisei half-board dinner', detail: 'Last gourmet mountain dinner & pack for Bolzano car drop-off' },
    ],
    tip: 'Alpe di Siusi closes to private cars 09:00–17:00, so the Ortisei gondola is the stress-free way up.',
  },
  {
    day: 12, date: '22 Jul', stopId: 'como', legTo: 'como', isMove: true,
    title: 'Bolzano straight to Lake Como',
    morning: [
      { kind: 'travel', mode: 'car', route: { from: 'Ortisei', to: 'Bolzano' }, duration: '45m' },
      { kind: 'activity', time: '09:00', lead: 'Drop car at Bolzano', detail: 'Return it at the station', places: ['Bolzano Railway Station'] },
      { kind: 'travel', mode: 'train', route: { from: 'Bolzano', to: 'Varenna-Esino', via: 'Milano Centrale' }, duration: '~4h 30m', price: '€35 pp', note: 'The last stretch from Milan is 1h 04m on Trenord' },
    ],
    afternoon: [
      { kind: 'activity', lead: 'Check into Varenna lakefront hotel', detail: 'Hero splurge stay (2N) — slow lakefront balcony afternoon after 6 days of hiking', places: ['Varenna, Lake Como'] },
    ],
    evening: [
      { kind: 'activity', lead: 'Varenna waterfront sunset & dinner', detail: 'Passeggiata degli Innamorati, lakeside aperitivo & Castello di Vezio views', places: ['Varenna, Lake Como'] },
    ],
    tip: 'Going straight to Varenna maximizes your lakefront boutique stay. Switch plans above if you want a 3-hour lunch & Arena walk in Verona on the way.',
  },
  {
    day: 13, date: '23 Jul', stopId: 'como', legTo: null, isMove: false,
    title: 'Lake Como wooden boat, Balbianello & Bellagio',
    morning: [
      { kind: 'travel', mode: 'ferry', route: { label: 'Classic wooden boat tour + Mid-Lake ferry' }, price: '~€95 pp boat + €18 ferry' },
      { kind: 'activity', lead: 'Villa del Balbianello (Lenno)', detail: 'Iconic lakeside gardens & villa (pre-book 30d ahead)', places: ['Villa del Balbianello, Lenno'] },
    ],
    afternoon: [
      { kind: 'activity', lead: 'Classic wooden boat cruise & Bellagio', detail: 'Glide past historic lakefront villas, then Villa Melzi gardens & lakeside lunch', places: ['Bellagio, Lake Como'] },
    ],
    evening: [
      { kind: 'activity', lead: 'Return to Varenna', detail: 'Golden-hour waterfront aperitivo & romantic lakeside dinner', places: ['Villa Monastero, Varenna'] },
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
      { kind: 'activity', lead: 'Check into Zermatt base', detail: 'Grab bakery/Coop breakfast staples & stroll Bahnhofstrasse', places: ['Kirchbrücke Matterhorn Viewpoint, Zermatt'] },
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
      { kind: 'activity', lead: 'Swiss fondue dinner', detail: 'Celebrate your Matterhorn day with traditional cheese fondue & Valais wine' },
    ],
    tip: 'Check live Matterhorn webcams at 07:00 before heading up.',
  },
  {
    day: 16, date: '26 Jul', stopId: 'zermatt', legTo: null, isMove: false,
    title: '5-Lakes Walk & Findeln Matterhorn lunch',
    morning: [
      { kind: 'travel', mode: 'cablecar', route: { from: 'Zermatt', to: 'Blauherd', via: 'Sunnegga' }, service: 'Funicular, then lift', price: 'CHF 30 with Half Fare' },
      { kind: 'activity', lead: 'Five Lakes Trail (5-Seenweg)', detail: 'Easy 2.5-hr walk from Blauherd', places: ['Blauherd, Zermatt'] },
      { kind: 'activity', lead: 'Stellisee reflection stop', detail: 'Best morning mirror shot of the Matterhorn', places: ['Stellisee, Zermatt'] },
    ],
    afternoon: [
      { kind: 'activity', lead: 'Findeln alpine lunch (Chez Vrony / Findlerhof)', detail: 'Honeymoon terrace lunch facing the Matterhorn right off the trail' },
      { kind: 'activity', lead: 'Historic wooden Hinterdorf', detail: 'Easy stroll through old village lanes or Gorner Gorge' },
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
      { kind: 'activity', lead: 'Lauterbrunnen bakery & Coop run', detail: 'Pick up breakfast & trail picnic staples, then grab a relaxed Swiss dinner' },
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
      { kind: 'activity', time: '13:30', lead: 'Departure to Singapore (Cathay Pacific)', detail: 'ZRH 13:30 → HKG 06:55–08:00 → 11:45 SIN' },
    ],
    evening: [
      { kind: 'activity', lead: 'Safe flight home!', detail: '20 days across Italy & Switzerland complete' },
    ],
    tip: 'Keep the SBB Mobile app handy for instant 2-tap half-fare tickets.',
  },
];
