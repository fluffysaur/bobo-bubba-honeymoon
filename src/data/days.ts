import type { DayPlan } from '../types/itinerary';

export const DAYS: DayPlan[] = [
  {
    day: 1, date: '11 Jul', stopId: 'rome', legTo: null, isMove: false,
    title: 'Arrive Rome · Pantheon, Trevi & Trastevere',
    transport: 'Leonardo Express FCO → Roma Termini (32m · €14 pp)',
    morning: [
      { lead: 'Land at Rome Fiumicino', detail: 'Leonardo Express straight to Roma Termini (32m)' },
      { lead: 'Drop bags near Termini', detail: 'Check in or store luggage at station-area B&B' },
    ],
    afternoon: [
      { lead: 'Historic center loop', detail: 'Pantheon (€5) → Piazza Navona → Trevi Fountain' },
      { lead: 'Spanish Steps & gelato', detail: 'Easy pace after the overnight flight' },
    ],
    evening: [
      { lead: 'Trastevere sunset dinner', detail: 'Cacio e pepe & carbonara in the backstreets' },
      { lead: 'Carrefour Express', detail: 'Grab fruit & water for tomorrow’s early start' },
    ],
    tip: 'Staying just 1 night saves hotel budget while still letting you experience Rome at golden hour.',
    places: ['Pantheon, Rome', 'Trevi Fountain, Rome', 'Trastevere, Rome'],
  },
  {
    day: 2, date: '12 Jul', stopId: 'florence', legTo: 'florence', isMove: true,
    title: 'Colosseum (AM) → Florence Highlights',
    transport: 'Frecciarossa / Italo Roma Termini → Firenze SMN (1h 25m · €15–35 pp)',
    morning: [
      { lead: '08:30 Colosseum & Roman Forum', detail: 'Pre-booked timed entry before the heat' },
      { lead: 'Late-morning fast train', detail: 'Grab bags near Termini → Firenze SMN (1h 25m)' },
    ],
    afternoon: [
      { lead: 'Duomo & Ponte Vecchio', detail: 'Drop bags and walk the historic core' },
      { lead: '17:00 Accademia Gallery', detail: 'Quieter late slot for Michelangelo’s David' },
    ],
    evening: [
      { lead: 'Piazzale Michelangelo sunset', detail: 'Picnic with Esselunga wine & focaccia' },
      { lead: 'Bistecca alla fiorentina', detail: 'Classic Florentine dinner nearby' },
    ],
    tip: 'Doing Florence city highlights today frees up all of Day 3 for your Tuscany day trip.',
    places: ['Colosseum, Rome', 'Duomo di Firenze', 'Piazzale Michelangelo, Florence'],
  },
  {
    day: 3, date: '13 Jul', stopId: 'florence', legTo: null, isMove: false,
    title: 'Tuscany · Siena & San Gimignano',
    transport: 'Autolinee Toscane Bus / Regional Train (~1h 15m each way · ~€20 pp)',
    morning: [
      { lead: 'Morning bus/train to Siena', detail: '~1h 15m from Florence' },
      { lead: 'Piazza del Campo & Cathedral', detail: 'Explore Siena’s striped Duomo and backstreets' },
    ],
    afternoon: [
      { lead: 'Hilltop San Gimignano', detail: 'Medieval towers & gelato at Piazza della Cisterna' },
      { lead: 'Optional winery tour', detail: 'Or swap for a Chianti / Val d’Orcia small-group tour' },
    ],
    evening: [
      { lead: 'Return to Florence', detail: 'Relaxed dinner in Oltrarno / Santo Spirito' },
    ],
    tip: 'Want a Val d’Orcia cypress-hills & winery tour instead of public buses? Small-group tours from Florence run ~€100–140 pp.',
    places: ['Piazza del Campo, Siena', 'San Gimignano, Italy', 'Val d Orcia, Tuscany'],
  },
  {
    day: 4, date: '14 Jul', stopId: 'cinqueterre', legTo: 'cinqueterre', isMove: true,
    title: 'Florence → Pisa Stopover → Cinque Terre',
    transport: 'Trenitalia Regional via Pisa & La Spezia (~2h 30m · €18–26 pp)',
    morning: [
      { lead: 'Train to Pisa Centrale', detail: 'Store luggage at the station' },
      { lead: '2h Leaning Tower stopover', detail: 'Walk Piazza dei Miracoli without detouring' },
    ],
    afternoon: [
      { lead: 'Continue to Cinque Terre', detail: 'Base in Levanto (4m from Monterosso, ~40% cheaper) or Monterosso' },
      { lead: 'Settle by the coast', detail: 'Beach dip or village stroll' },
    ],
    evening: [
      { lead: 'Ligurian seafood dinner', detail: 'Grilled prawns & trofie al pesto at sunset' },
    ],
    tip: 'Levanto is on the exact same Cinque Terre Express rail line with flat beaches and much better apartment rates.',
    places: ['Leaning Tower of Pisa', 'Monterosso al Mare', 'Levanto, Italy'],
  },
  {
    day: 5, date: '15 Jul', stopId: 'cinqueterre', legTo: null, isMove: false,
    title: 'Cinque Terre · Coastal Trail & Manarola',
    transport: 'Cinque Terre Treno MS Card (~€32.50/day) + Ferry',
    morning: [
      { lead: '07:30 Sentiero Azzurro hike', detail: 'Monterosso → Vernazza before midday heat' },
      { lead: 'Vernazza harbor break', detail: 'Coffee & focaccia by the water' },
    ],
    afternoon: [
      { lead: 'Village hop by train & ferry', detail: 'Corniglia, Manarola, and Riomaggiore' },
      { lead: 'Swim at Manarola harbor', detail: 'Cool off off the rocky cove' },
    ],
    evening: [
      { lead: 'Nessun Dorma aperitivo', detail: 'Cliffside sunset in Manarola (join virtual queue in app)' },
    ],
    tip: 'Buying a 1-day Treno Card on Day 5 + single €5 hops on Day 4 saves ~€15 pp vs a 2-day card.',
    places: ['Vernazza, Italy', 'Nessun Dorma, Manarola', 'Riomaggiore, Italy'],
  },
  {
    day: 6, date: '16 Jul', stopId: 'cortina', legTo: 'cortina', isMove: true,
    title: 'Cinque Terre → Bolzano → East Dolomites',
    transport: 'Rail via Milan/Verona → Bolzano (~5h 45m · €55 pp) + Car (2h 15m)',
    morning: [
      { lead: 'Early rail north to Bolzano', detail: 'Connect via Milan & Verona (~5h 45m)' },
    ],
    afternoon: [
      { lead: 'Pick up 6-day rental car', detail: 'Compact car at Bolzano station (~€55/day)' },
      { lead: 'Great Dolomites Road', detail: 'Scenic 2h 15m drive past Lago di Carezza to Cortina / Dobbiaco' },
    ],
    evening: [
      { lead: 'Check into East Dolomites', detail: 'Cook in or grab South Tyrolean dinner' },
    ],
    tip: 'Bring your International Driving Permit (IDP) for Bolzano pickup.',
    places: ['Bolzano Railway Station', 'Lago di Carezza', "Cortina d'Ampezzo, Italy"],
  },
  {
    day: 7, date: '17 Jul', stopId: 'cortina', legTo: null, isMove: false,
    title: 'Lago di Braies & Tre Cime di Lavaredo',
    transport: 'Rental Car (~€30–40 Tre Cime toll)',
    morning: [
      { lead: '07:00 departure to Lago di Braies', detail: 'Arrive before 09:00 access controls' },
      { lead: '1-hr emerald lake loop', detail: 'Quiet reflections before tour buses' },
    ],
    afternoon: [
      { lead: 'Drive up Tre Cime toll road', detail: 'Park at Rifugio Auronzo' },
      { lead: '10 km Tre Cime loop hike', detail: 'Classic Dolomites amphitheater views' },
    ],
    evening: [
      { lead: 'Relaxed base dinner', detail: 'Rest legs back at your East Dolomites apartment' },
    ],
    tip: 'Pre-book Lago di Braies parking and the Tre Cime toll slot online as soon as summer dates open.',
    places: ['Lago di Braies, Italy', 'Rifugio Auronzo, Tre Cime', 'Tre Cime di Lavaredo'],
  },
  {
    day: 8, date: '18 Jul', stopId: 'cortina', legTo: null, isMove: false,
    title: 'Lago di Sorapis or Cinque Torri',
    transport: 'Rental Car (20–25m drive)',
    morning: [
      { lead: '07:30 Lago di Sorapis hike', detail: '12 km round trip to milky-turquoise glacial lake' },
      { lead: 'Easier option: Cinque Torri', detail: 'Chairlift (€25 pp) + WWI open-air museum' },
    ],
    afternoon: [
      { lead: 'Cortina Corso Italia', detail: 'Coffee, strudel, or scenic Passo Tre Croci drive' },
    ],
    evening: [
      { lead: 'Final night in East Dolomites', detail: 'Pack for tomorrow’s mountain-pass drive' },
    ],
    tip: 'Start Lago di Sorapis by 07:30—the trail has narrow ledges and gets busy by mid-morning.',
    places: ['Lago di Sorapis, Italy', 'Cinque Torri, Cortina', 'Passo Tre Croci'],
  },
  {
    day: 9, date: '19 Jul', stopId: 'ortisei', legTo: 'ortisei', isMove: true,
    title: 'Passo Giau & Gardena → Ortisei',
    transport: 'Rental Car Scenic Drive (~2h 15m across high passes)',
    morning: [
      { lead: 'Drive over Passo Giau (2,236m)', detail: 'Panoramic photo stops along the hairpin climb' },
    ],
    afternoon: [
      { lead: 'Cross Alta Badia & Passo Gardena', detail: 'Drop into Val Gardena' },
      { lead: 'Check into Ortisei apartment', detail: 'Mountain-view base for the next 3 nights' },
    ],
    evening: [
      { lead: 'Ortisei pedestrian center', detail: 'Evening stroll & grocery run at Despar/Coop' },
    ],
    tip: 'Refuel in the valleys—mountain pass petrol stations are rare.',
    places: ['Passo Giau, Italy', 'Passo Gardena, Italy', 'Ortisei, Val Gardena'],
  },
  {
    day: 10, date: '20 Jul', stopId: 'ortisei', legTo: null, isMove: false,
    title: 'Seceda Ridgeline & Val di Funes',
    transport: 'Ortisei → Seceda Cable Car (~€74 return) + Car',
    morning: [
      { lead: '08:30 first lift to Seceda (2,519m)', detail: 'Beat the clouds to the jagged Odle peaks' },
      { lead: 'Ridge walk & rifugio coffee', detail: 'Easy panoramic loop along the crest' },
    ],
    afternoon: [
      { lead: '40m drive to Val di Funes', detail: 'San Giovanni in Ranui & Santa Maddalena viewpoint' },
    ],
    evening: [
      { lead: 'Balcony dinner in Ortisei', detail: 'Cook in with sunset views over Val Gardena' },
    ],
    tip: 'Book Seceda cable car online for a timed slot and small early-bird discount.',
    places: ['Seceda Cable Car, Ortisei', 'Chiesa di San Giovanni in Ranui', 'Santa Maddalena, Val di Funes'],
  },
  {
    day: 11, date: '21 Jul', stopId: 'ortisei', legTo: null, isMove: false,
    title: 'Alpe di Siusi & Passo Sella',
    transport: 'Ortisei → Mont Sëuc Gondola (~€27 return)',
    morning: [
      { lead: 'Mont Sëuc Gondola to Alpe di Siusi', detail: 'Effortless walks across Europe’s largest alpine meadow' },
    ],
    afternoon: [
      { lead: 'Passo Sella scenic loop', detail: 'Short drive beneath the Sassolungo massif, or spa/rest' },
    ],
    evening: [
      { lead: 'Pack for Bolzano car drop-off', detail: 'Early 45m drive tomorrow morning' },
    ],
    tip: 'Alpe di Siusi closes to private cars 09:00–17:00—the Ortisei gondola is stress-free.',
    places: ['Alpe di Siusi, Italy', 'Passo Sella, Italy'],
  },
  {
    day: 12, date: '22 Jul', stopId: 'como', legTo: 'como', isMove: true,
    title: 'Bolzano → Verona Stopover → Lake Como',
    transport: 'Drive 45m + Rail Bolzano → Verona (1h 30m) → Milan → Varenna (~3h · €35 pp)',
    morning: [
      { lead: '09:00 drop car at Bolzano', detail: '45m drive from Ortisei to station return' },
      { lead: 'Train to Verona Porta Nuova', detail: '1h 30m direct rail south' },
    ],
    afternoon: [
      { lead: '3-hour Verona stopover', detail: 'Store bags (~€6/bag) · Arena, Piazza delle Erbe & lunch' },
      { lead: 'Rail to Varenna-Esino', detail: 'Connect via Milano Centrale up to Lake Como' },
    ],
    evening: [
      { lead: 'Varenna waterfront sunset', detail: 'Passeggiata degli Innamorati & Castello di Vezio' },
    ],
    tip: 'Verona sits directly on your Bolzano→Milan rail line—zero detour needed! Toggle below if you prefer going straight to Lake Como.',
    places: ['Verona Arena, Italy', 'Piazza delle Erbe, Verona', 'Varenna, Lake Como'],
  },
  {
    day: 13, date: '23 Jul', stopId: 'como', legTo: null, isMove: false,
    title: 'Villa del Balbianello & Bellagio',
    transport: 'Mid-Lake Ferry Day Pass (~€18 pp)',
    morning: [
      { lead: 'Morning ferry to Lenno', detail: 'Villa del Balbianello gardens & villa (pre-book ahead)' },
    ],
    afternoon: [
      { lead: 'Ferry across to Bellagio', detail: 'Villa Melzi gardens, lakeside lanes & lunch' },
    ],
    evening: [
      { lead: 'Return ferry to Varenna', detail: 'Golden-hour waterfront aperitivo' },
    ],
    tip: 'Villa del Balbianello is open Thursdays (23 Jul)—book 30 days ahead.',
    places: ['Villa del Balbianello, Lenno', 'Bellagio, Lake Como', 'Villa Monastero, Varenna'],
  },
  {
    day: 14, date: '24 Jul', stopId: 'zermatt', legTo: 'zermatt', isMove: true,
    title: 'Lake Como → Brig → Zermatt',
    transport: 'Trenord + EuroCity + MGB (~5h 15m · ~CHF 58 w/ Half Fare)',
    morning: [
      { lead: 'Varenna → Milano Centrale', detail: 'Morning Trenord lakeside train' },
      { lead: 'EuroCity via Simplon Tunnel', detail: 'Cross into Switzerland at Brig' },
    ],
    afternoon: [
      { lead: 'Matterhorn Gotthard Bahn', detail: 'Scenic climb into car-free Zermatt' },
    ],
    evening: [
      { lead: 'Check into Matterhorn-view studio', detail: 'Stock up at Migros/Coop & stroll Bahnhofstrasse' },
    ],
    tip: 'Skipping St. Moritz saves a 1-night hotel move and ~S$280 in panoramic seat reservations.',
    places: ['Zermatt Railway Station', 'Kirchbrücke Matterhorn Viewpoint, Zermatt'],
  },
  {
    day: 15, date: '25 Jul', stopId: 'zermatt', legTo: null, isMove: false,
    title: 'Gornergrat & Riffelsee Reflection',
    transport: 'Gornergrat Bahn (CHF 66 w/ Half Fare)',
    morning: [
      { lead: 'Cogwheel up to Gornergrat (3,089m)', detail: 'Panorama of 29 four-thousand-meter peaks' },
    ],
    afternoon: [
      { lead: 'Hike down to Riffelsee', detail: 'Iconic Matterhorn lake reflection, then ride back down' },
    ],
    evening: [
      { lead: 'Dinner with Matterhorn views', detail: 'Cook in or splurge on Swiss fondue' },
    ],
    tip: 'Check live Matterhorn webcams at 07:00 before heading up.',
    places: ['Gornergrat, Zermatt', 'Riffelsee, Zermatt'],
  },
  {
    day: 16, date: '26 Jul', stopId: 'zermatt', legTo: null, isMove: false,
    title: '5-Lakes Walk & Old Zermatt',
    transport: 'Sunnegga–Blauherd Funicular/Lift (CHF 30 w/ Half Fare)',
    morning: [
      { lead: 'Lift to Blauherd', detail: 'Walk the easy 2.5-hr Five Lakes Trail (5-Seenweg)' },
      { lead: 'Stellisee reflection stop', detail: 'Best morning mirror shot of the Matterhorn' },
    ],
    afternoon: [
      { lead: 'Historic wooden Hinterdorf', detail: 'Relax in old village lanes or visit Gorner Gorge' },
    ],
    evening: [
      { lead: 'Final evening in Zermatt', detail: 'Easy pace before tomorrow’s move to Lauterbrunnen' },
    ],
    tip: 'Having 3 nights in Zermatt gives you a weather buffer so you don’t miss a clear Matterhorn morning.',
    places: ['Blauherd, Zermatt', 'Stellisee, Zermatt'],
  },
  {
    day: 17, date: '27 Jul', stopId: 'lauterbrunnen', legTo: 'lauterbrunnen', isMove: true,
    title: 'Zermatt → Lauterbrunnen (4-Night Base)',
    transport: 'SBB via Visp, Spiez & Interlaken Ost (~2h 55m · CHF 36 w/ Half Fare)',
    morning: [
      { lead: 'SBB via Lötschberg Base Tunnel', detail: 'Zermatt → Visp → Spiez → Interlaken Ost → Lauterbrunnen (~2h 55m)' },
    ],
    afternoon: [
      { lead: 'Check into waterfall-view base', detail: '4 nights in one place—no more packing' },
      { lead: 'Staubbach & Trümmelbach Falls', detail: 'Easy valley walk right from the village' },
    ],
    evening: [
      { lead: 'Lauterbrunnen Coop run', detail: 'Stock up for 4 days of mountain picnics & dinners' },
    ],
    tip: '4 nights in one base eliminates all remaining hotel moves before your flight home.',
    places: ['Staubbach Falls, Lauterbrunnen', 'Trümmelbach Falls, Lauterbrunnen'],
  },
  {
    day: 18, date: '28 Jul', stopId: 'lauterbrunnen', legTo: null, isMove: false,
    title: 'Mürren, Gimmelwald & Panorama Walk',
    transport: 'Grütschalp Cable Car + Mountain Train (~CHF 12 w/ Half Fare)',
    morning: [
      { lead: 'Grütschalp → car-free Mürren', detail: 'Cable car + cliffside mountain railway' },
      { lead: 'Walk down to Gimmelwald', detail: 'Flat flower-lined alpine trail' },
    ],
    afternoon: [
      { lead: 'Lake Brienz or Grindelwald First', detail: 'Optional swim/kayak at Bönigen or ridge walk' },
    ],
    evening: [
      { lead: 'Quiet balcony evening', detail: 'Watch the valley walls glow at dusk' },
    ],
    tip: 'With 4 nights here, you can pick the clearest forecast day for your big summit excursion.',
    places: ['Mürren, Switzerland', 'Gimmelwald, Switzerland', 'Bönigen, Lake Brienz'],
  },
  {
    day: 19, date: '29 Jul', stopId: 'lauterbrunnen', legTo: null, isMove: false,
    title: 'Schilthorn – Piz Gloria & Lake Brienz',
    transport: 'Cable Car Stechelberg → Schilthorn (CHF 54 w/ Half Fare)',
    morning: [
      { lead: 'Ascend to Schilthorn (2,970m)', detail: '360° Eiger–Mönch–Jungfrau views at half the cost of Jungfraujoch' },
    ],
    afternoon: [
      { lead: 'Descend via Mürren', detail: 'Head to Interlaken Ost for a turquoise Lake Brienz cruise' },
    ],
    evening: [
      { lead: 'Relaxed dinner in Lauterbrunnen', detail: 'Unwind back in the valley' },
    ],
    tip: 'Use the swap toggle below if you want to splurge on Jungfraujoch instead.',
    places: ['Schilthorn Piz Gloria, Switzerland', 'Jungfraujoch, Switzerland', 'Iseltwald, Lake Brienz'],
  },
  {
    day: 20, date: '30 Jul', stopId: 'lauterbrunnen', legTo: null, isMove: false,
    title: 'Lucerne & Lake Lucerne Day Trip',
    transport: 'Luzern–Interlaken Express (1h 50m each way · ~CHF 34 return w/ Half Fare)',
    morning: [
      { lead: 'Luzern–Interlaken Express', detail: 'Panoramic ride over the Brünig Pass—zero bag packing' },
    ],
    afternoon: [
      { lead: 'Chapel Bridge & Old Town', detail: 'Lion Monument, lakeside promenade, or Mt. Rigi boat' },
    ],
    evening: [
      { lead: 'Return to Lauterbrunnen', detail: 'Final Swiss evening & pack for ZRH' },
    ],
    tip: 'You get the best of Lucerne as an effortless day trip while keeping your 4-night Lauterbrunnen base.',
    places: ['Chapel Bridge, Lucerne', 'Lion Monument, Lucerne', 'Mount Rigi, Switzerland'],
  },
  {
    day: 21, date: '31 Jul', stopId: 'zurich', legTo: 'zurich', isMove: true,
    title: 'Lauterbrunnen → Zurich Airport (ZRH)',
    transport: 'SBB Lauterbrunnen → Interlaken → Bern → ZRH (2h 43m · CHF 43.50 w/ Half Fare)',
    morning: [
      { lead: '07:31 SBB from Lauterbrunnen', detail: 'Arrives Zurich Airport 10:14 AM (~3 hrs before flight)' },
    ],
    afternoon: [
      { lead: 'VAT refunds & duty-free', detail: 'Swiss & EU stamps, last Swiss chocolate' },
      { lead: '13:00 departure to Singapore', detail: 'Direct flight home' },
    ],
    evening: [
      { lead: 'Safe flight home!', detail: '21 days across Italy & Switzerland complete' },
    ],
    tip: 'Keep the SBB Mobile app handy for instant 2-tap half-fare tickets.',
    places: ['Zurich Airport, Switzerland'],
  },
];
