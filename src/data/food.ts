import type { SwapOptions } from '../types/itinerary';

export type MealKind = 'Lunch' | 'Dinner' | 'Snack' | 'Coffee' | 'Aperitivo' | 'Gelato';

export interface FoodPick {
  meal: MealKind;
  name: string;
  /** What to order, plus the one thing to know before going. */
  note: string;
  /** Rough price per person. */
  price: string;
  /** Over the €35 / CHF 45 per person daily food budget. */
  splurge?: boolean;
  /** Google Maps search text. */
  mapQ: string;
  /** Show only when a day's plan choice matches. */
  when?: { swap: keyof SwapOptions; value: boolean };
}

// Hours checked Dec 2026 on each place's own site or its tourism-board listing.
export const FOOD: Partial<Record<number, FoodPick[]>> = {
  1: [
    { meal: 'Lunch', name: 'Pane & Salame', note: 'Mortadella panino or a salumi board, 3 min from Trevi. Open daily.', price: '€10–15', mapQ: 'Pane e Salame, Via di Santa Maria in Via 19, Rome' },
    { meal: 'Dinner', name: 'I Vascellari', note: 'Carbonara & fried artichokes in Trastevere. Book; closed Mondays.', price: '€20–28', mapQ: 'I Vascellari, Via dei Vascellari 21, Rome' },
    { meal: 'Gelato', name: 'Otaleg', note: 'Pistachio & dark chocolate, a short walk from dinner.', price: '€3–5', mapQ: 'Otaleg, Via di San Cosimato 14a, Rome' },
  ],
  2: [
    { meal: 'Lunch', name: 'All’Antico Vinaio', note: 'Schiacciata sandwiches near Ponte Vecchio. Expect a short queue.', price: '€6–10', mapQ: "All'Antico Vinaio, Via dei Neri 65, Florence" },
    { meal: 'Dinner', name: 'La Beppa Fioraia', note: 'Bistecca for two, downhill from Piazzale Michelangelo. Open Mondays; book.', price: '€45–60', splurge: true, mapQ: 'La Beppa Fioraia, Via dell Erta Canina 6r, Florence' },
    { meal: 'Dinner', name: 'Il Santo Bevitore', note: 'On-budget Tuscan dinner in Santo Spirito instead. Book.', price: '€25–30', mapQ: 'Il Santo Bevitore, Via Santo Spirito 64, Florence' },
  ],
  3: [
    { meal: 'Lunch', name: 'Mercato Centrale', note: 'Upstairs food hall: lampredotto or fresh pasta.', price: '€10–15', mapQ: 'Mercato Centrale Firenze', when: { swap: 'bologna', value: true } },
    { meal: 'Snack', name: 'Simoni Laboratorio', note: 'Mortadella panino & Lambrusco in the Quadrilatero.', price: '€10–15', mapQ: 'Simoni Laboratorio, Via Pescherie Vecchie 3b, Bologna', when: { swap: 'bologna', value: true } },
    { meal: 'Dinner', name: 'Osteria dell’Orsa', note: 'Tagliatelle al ragù & tortellini. No bookings, so go early.', price: '€15–25', mapQ: "Osteria dell'Orsa, Via Mentana 1, Bologna", when: { swap: 'bologna', value: true } },
    { meal: 'Dinner', name: 'Il Santo Bevitore', note: 'Easy Oltrarno dinner after the tour. Book.', price: '€25–30', mapQ: 'Il Santo Bevitore, Via Santo Spirito 64, Florence', when: { swap: 'bologna', value: false } },
  ],
  4: [
    { meal: 'Lunch', name: 'Pizzeria Il Montino', note: 'Cecina in focaccia, a cheap Pisa classic near the station route.', price: '< €10', mapQ: 'Pizzeria Il Montino, Via del Monte 1, Pisa' },
    { meal: 'Snack', name: 'Il Frantoio', note: 'Pesto focaccia in Monterosso. Closed Thursdays, so today.', price: '€3–5', mapQ: 'Il Frantoio, Via Gioberti 1, Monterosso al Mare' },
    { meal: 'Dinner', name: 'Trattoria da Oscar', note: 'Octopus salad & spaghetti alle vongole. Book.', price: '~€25', mapQ: 'Trattoria da Oscar, Via Vittorio Emanuele 67, Monterosso al Mare' },
  ],
  5: [
    { meal: 'Snack', name: 'Batti Batti Focacceria', note: 'Focaccia after the hike, end of Vernazza’s main street.', price: '€3–6', mapQ: 'Batti Batti Focacceria, Vernazza' },
    { meal: 'Aperitivo', name: 'Nessun Dorma', note: 'Open in season. Join the app queue before 17:00.', price: '€15–20', mapQ: 'Nessun Dorma, Manarola' },
    { meal: 'Dinner', name: 'Gastronomia San Martino', note: 'Chalkboard pastas back in Monterosso.', price: '€15–20', mapQ: 'Gastronomia San Martino, Via San Martino 3, Monterosso al Mare' },
  ],
  6: [
    { meal: 'Lunch', name: 'Hopfen & Co.', note: 'Knödel & house beer, 10 min from Bolzano station.', price: '€15–20', mapQ: 'Hopfen & Co, Piazza delle Erbe 17, Bolzano' },
    { meal: 'Dinner', name: 'Winkelkeller', note: 'Goulash soup & cheese dumplings in Dobbiaco. Book.', price: '€25–35', mapQ: 'Restaurant Winkelkeller, Dobbiaco' },
  ],
  7: [
    { meal: 'Lunch', name: 'Rifugio Locatelli', note: 'Knödel & strudel facing the Tre Cime, halfway round the loop.', price: '€15–20', mapQ: 'Rifugio Locatelli, Tre Cime' },
    { meal: 'Dinner', name: 'Kugler Speckstube', note: 'Speck board & ravioli with locals. Book.', price: '€30–40', mapQ: 'Kugler Speckstube, Dobbiaco' },
  ],
  8: [
    { meal: 'Lunch', name: 'Rifugio Vandelli', note: 'Simple hut pasta at the lake. Bring cash & your own water.', price: '€15–20', mapQ: 'Rifugio Vandelli, Lago di Sorapis' },
    { meal: 'Coffee', name: 'Pasticceria Lovat', note: 'Cake & hot chocolate on Corso Italia.', price: '€8–10', mapQ: 'Bar Pasticceria Lovat, Corso Italia 65, Cortina' },
    { meal: 'Dinner', name: 'Hans Pizzeria', note: 'Pizza or goulash, an easy last Dobbiaco night.', price: '€20–25', mapQ: 'Hans Pizzeria Restaurant, Via Pusteria 9, Dobbiaco' },
  ],
  9: [
    { meal: 'Lunch', name: 'Rifugio Averau', note: 'Casunziei with mountain herbs above Passo Giau. Book.', price: '€25–30', mapQ: 'Rifugio Averau, Cortina' },
    { meal: 'Dinner', name: 'Tubladel', note: 'Michelin-listed Ladin stube; venison pappardelle. Book.', price: '€50–60', splurge: true, mapQ: 'Tubladel, Via Trebinger 22, Ortisei' },
    { meal: 'Dinner', name: 'Stua Catores', note: 'On-budget family inn: ravioli & dumplings.', price: '€25–30', mapQ: 'Stua Catores, Ortisei' },
  ],
  10: [
    { meal: 'Lunch', name: 'Baita Sofie', note: 'Goulash & dumplings on the Seceda ridge.', price: '€20–25', mapQ: 'Baita Sofie, Seceda' },
    { meal: 'Snack', name: 'Zanser Schwaige', note: 'Speck, cheese & cake in Val di Funes.', price: '€10–15', mapQ: 'Zanser Schwaige, Val di Funes' },
    { meal: 'Dinner', name: 'Snetonstube', note: 'Spätzle & schnitzel in Ortisei. Book.', price: '€25–30', mapQ: 'Snetonstube, Ortisei' },
  ],
  11: [
    { meal: 'Lunch', name: 'Rauch Hütte', note: 'Grilled local meat out on the Alpe di Siusi.', price: '€25–35', mapQ: 'Rauch Hütte, Alpe di Siusi' },
    { meal: 'Dinner', name: 'Stua Catores', note: 'Last mountain dinner: homemade ravioli.', price: '€25–30', mapQ: 'Stua Catores, Ortisei' },
  ],
  12: [
    { meal: 'Aperitivo', name: 'Bar Il Molo', note: 'Sunset spritz on the water.', price: '€10–15', mapQ: 'Bar Il Molo, Via Riva Garibaldi 14, Varenna' },
    { meal: 'Dinner', name: 'Varenna Caffè Bistrot', note: 'Pasta, cheese plates & tiramisu.', price: '€20–30', mapQ: 'Varenna Caffe Bistrot, Varenna' },
    { meal: 'Dinner', name: 'Al Prato', note: 'Lake fish & risotto. Book; deposit may be asked.', price: '~€55', splurge: true, mapQ: 'Ristorante Al Prato, Varenna' },
  ],
  13: [
    { meal: 'Lunch', name: 'Trattoria San Giacomo', note: 'Ragù fettuccine up the Bellagio steps. Go early.', price: '€20–25', mapQ: 'Trattoria San Giacomo, Salita Serbelloni 45, Bellagio' },
    { meal: 'Gelato', name: 'Gelateria del Borgo', note: 'Pistachio before the ferry back.', price: '€3–5', mapQ: 'Gelateria del Borgo, Via Garibaldi 46, Bellagio' },
    { meal: 'Dinner', name: 'Bar Il Molo', note: 'Pizza or pasta by the water.', price: '€15–20', mapQ: 'Bar Il Molo, Via Riva Garibaldi 14, Varenna' },
  ],
  14: [
    { meal: 'Dinner', name: 'Grampi’s', note: 'Wood-fired pizza on Bahnhofstrasse. Book on Saturday.', price: 'CHF 25–35', mapQ: "Grampi's, Bahnhofstrasse 70, Zermatt" },
    { meal: 'Dinner', name: 'Da Vinci Täsch', note: 'Pizza & pasta near the hotel.', price: 'CHF 25–30', mapQ: 'Da Vinci, Kantonsstrasse 129, Täsch' },
  ],
  15: [
    { meal: 'Lunch', name: 'Coop picnic', note: 'Buy on Saturday. Zmutt’s huts haven’t confirmed summer hours.', price: 'CHF 10–15', mapQ: 'Coop Zermatt' },
    { meal: 'Dinner', name: 'Whymper-Stube', note: 'Cheese fondue CHF 31 pp (min. 2). Book.', price: '~CHF 40', mapQ: 'Whymper-Stube, Bahnhofstrasse 80, Zermatt' },
  ],
  16: [
    { meal: 'Lunch', name: 'Adler Hitta', note: 'Wood-fire grilled chicken in Findeln. Book.', price: 'CHF 25–35', mapQ: 'Adler Hitta, Findeln, Zermatt' },
    { meal: 'Lunch', name: 'Chez Vrony', note: 'Open in summer. Bookings open ~3 months ahead; no-show fee.', price: 'CHF 45–60', splurge: true, mapQ: 'Chez Vrony, Findeln, Zermatt' },
  ],
  17: [
    { meal: 'Snack', name: 'Stefan von Allmen', note: 'Bakery for breakfast & trail picnics.', price: 'CHF 8–12', mapQ: 'Bäckerei Stefan von Allmen, Lauterbrunnen' },
    { meal: 'Dinner', name: 'Hotel Oberland', note: 'Fondue CHF 27.50 pp or rösti. Book.', price: 'CHF 30–35', mapQ: 'Hotel Oberland, Lauterbrunnen' },
  ],
  18: [
    { meal: 'Lunch', name: 'Eiger Guesthouse', note: 'Pizza or pasta opposite Mürren station.', price: 'CHF 20–30', mapQ: 'Eiger Guesthouse, Mürren' },
    { meal: 'Dinner', name: 'Weidstübli', note: 'Fondue or rösti by the campsite. Book.', price: 'CHF 25–30', mapQ: 'Restaurant Weidstübli, Lauterbrunnen' },
  ],
  19: [
    { meal: 'Lunch', name: 'Bistro Birg', note: 'Rösti & sausage at the mid-station on the way down.', price: 'CHF 20–28', mapQ: 'Bistro Birg, Schilthorn', when: { swap: 'schilthorn', value: true } },
    { meal: 'Lunch', name: 'Piz Gloria', note: 'Revolving summit restaurant.', price: 'CHF 35–50', splurge: true, mapQ: 'Piz Gloria, Schilthorn', when: { swap: 'schilthorn', value: true } },
    { meal: 'Dinner', name: 'Hotel Oberland', note: 'Last Swiss fondue. Silberhorn’s pizzeria is shut Thursdays.', price: 'CHF 30–35', mapQ: 'Hotel Oberland, Lauterbrunnen' },
  ],
  20: [
    { meal: 'Lunch', name: 'Marché', note: 'Self-service airside, after security.', price: 'CHF 15–25', mapQ: 'Marché Restaurant, Zurich Airport' },
  ],
};

export function getFoodPicks(day: number, swaps: SwapOptions): FoodPick[] {
  return (FOOD[day] ?? []).filter(pick => !pick.when || swaps[pick.when.swap] === pick.when.value);
}
