import { TRANSPORT_LEGS } from '../data/transport';
import { CHF_TO_SGD, computeSwissPassComparison } from '../lib/budget';
import type { ExcursionOptions, PaxCount } from '../types/itinerary';

interface TransportTabProps {
  pax: PaxCount;
  excursions: ExcursionOptions;
  onToggleExcursion: (key: keyof ExcursionOptions, checked: boolean) => void;
}

const EXCURSION_ITEMS: Array<{
  key: keyof ExcursionOptions;
  label: string;
  priceLabel: string;
}> = [
  {
    key: 'gornergrat',
    label: 'Gornergrat Railway (Zermatt)',
    priceLabel: 'CHF 132 full',
  },
  {
    key: 'schilthorn',
    label: 'Schilthorn / Piz Gloria (Mürren)',
    priceLabel: 'CHF 108 full',
  },
  {
    key: 'jungfrau',
    label: 'Jungfraujoch (Top of Europe)',
    priceLabel: 'CHF 235 full',
  },
  {
    key: 'lucerne',
    label: 'Lucerne Day Trip + Lake Brienz Boat',
    priceLabel: 'CHF 88 full',
  },
];

function formatLegCost(
  costEur: number,
  costChf: number,
  mult: number,
): string {
  const parts: string[] = [];
  if (costEur > 0) parts.push(`€${Math.round(costEur * mult)}`);
  if (costChf > 0) parts.push(`CHF ${Math.round(costChf * mult)}`);
  return parts.join(' + ');
}

export function TransportTab({
  pax,
  excursions,
  onToggleExcursion,
}: TransportTabProps) {
  const { hfTotal, stpTotal, ptpTotal, winner, savings } =
    computeSwissPassComparison(pax, excursions);
  const paxLabel = pax === 1 ? '1 Adult' : '2 Adults';

  return (
    <section className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <div className="text-xs font-bold uppercase tracking-wider text-rose-600">
            Italy Rail &amp; Ferries (D1–6 &amp; D12–14)
          </div>
          <h3 className="text-base font-bold text-slate-900 mt-1">
            100% Public Transport
          </h3>
          <p className="text-sm text-slate-600 mt-1.5">
            Frecciarossa &amp; Italo link Rome, Florence, Cinque Terre, Verona,
            and Lake Como city-center to city-center—no ZTL fines or garage
            fees.
          </p>
        </div>
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/30 p-4 shadow-sm">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            East + West Dolomites (D6–12 · 6 Days)
          </div>
          <h3 className="text-base font-bold text-slate-900 mt-1">
            Rent a Compact Car in Bolzano
          </h3>
          <p className="text-sm text-slate-600 mt-1.5">
            Same-station pickup &amp; return in Bolzano (~€50–65/day, zero
            one-way fee). Essential for 07:00 Lago di Braies, Tre Cime, and
            mountain passes.
          </p>
        </div>
        <div className="rounded-2xl border border-blue-200 bg-blue-50/30 p-4 shadow-sm">
          <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
            Swiss Alps (D14–21 · 7 Nights)
          </div>
          <h3 className="text-base font-bold text-slate-900 mt-1">
            Direct Varenna → Zermatt + SBB
          </h3>
          <p className="text-sm text-slate-600 mt-1.5">
            Skipping the 1-night St. Moritz detour cuts a hotel move, halves
            travel time (5h 15m via Milan &amp; Brig), and saves ~S$280 on
            panoramic reservations.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              Swiss Rail Pass Comparator (Days 14–21)
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Toggle your mountain excursions to compare the{' '}
              <strong>Half Fare Card (CHF 150)</strong> vs{' '}
              <strong>8-Day Swiss Travel Pass (CHF 439)</strong>.
            </p>
          </div>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200 self-start sm:self-auto">
            {winner} saves CHF {savings} (~S${Math.round(savings * CHF_TO_SGD)})
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-5 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
              Mountain Lifts &amp; Day Trips
            </div>
            {EXCURSION_ITEMS.map(item => (
              <label
                key={item.key}
                className="flex items-center justify-between p-2.5 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer"
              >
                <span className="flex items-center gap-2 text-sm font-medium text-slate-800">
                  <input
                    type="checkbox"
                    className="rounded text-blue-600"
                    checked={excursions[item.key]}
                    onChange={e => onToggleExcursion(item.key, e.target.checked)}
                  />
                  {item.label}
                </span>
                <span className="text-xs text-slate-500">
                  {item.priceLabel}
                </span>
              </label>
            ))}
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div
              className={`rounded-xl border p-4 ${
                hfTotal <= stpTotal
                  ? 'border-blue-500 bg-blue-50/40 ring-1 ring-blue-500'
                  : 'border-slate-200 bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-blue-700">
                  Half Fare Card
                </span>
                {hfTotal <= stpTotal && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-600 text-white">
                    BEST VALUE
                  </span>
                )}
              </div>
              <div className="text-2xl font-extrabold text-slate-900 mt-1">
                CHF {hfTotal}
              </div>
              <p className="text-xs text-slate-600 mt-1">
                ~S${Math.round(hfTotal * CHF_TO_SGD)} · CHF 150/person + 50% off
                all SBB trains, boats &amp; lifts.
              </p>
            </div>

            <div
              className={`rounded-xl border p-4 ${
                stpTotal < hfTotal
                  ? 'border-blue-500 bg-blue-50/40 ring-1 ring-blue-500'
                  : 'border-slate-200 bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-slate-700">
                  8-Day Travel Pass
                </span>
                {stpTotal < hfTotal && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-600 text-white">
                    BEST VALUE
                  </span>
                )}
              </div>
              <div className="text-2xl font-extrabold text-slate-900 mt-1">
                CHF {stpTotal}
              </div>
              <p className="text-xs text-slate-600 mt-1">
                ~S${Math.round(stpTotal * CHF_TO_SGD)} · CHF 439/person (D14–21)
                · Hop-on convenience.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-bold uppercase text-slate-500">
                Full Point-to-Point
              </div>
              <div className="text-2xl font-extrabold text-slate-900 mt-1">
                CHF {ptpTotal}
              </div>
              <p className="text-xs text-slate-600 mt-1">
                ~S${Math.round(ptpTotal * CHF_TO_SGD)} · Un-discounted standard
                SBB fares &amp; lifts.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm">
        <h2 className="text-base sm:text-lg font-bold text-slate-900 mb-1">
          Leg-by-Leg Transport Routes &amp; Verified Prices
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mb-4">
          Shown for{' '}
          <span className="font-semibold text-slate-700">{paxLabel}</span> (2nd
          class rail, advance / Half Fare rates).
        </p>

        {/* Mobile Card List */}
        <div className="md:hidden space-y-2.5">
          {TRANSPORT_LEGS.map(leg => {
            const mult = leg.isGroupCost ? 1 : pax;
            return (
              <div
                key={leg.day + leg.route}
                className="p-3 rounded-xl border border-slate-200 bg-slate-50 space-y-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-500">
                    {leg.day} · {leg.duration}
                  </span>
                  <span className="text-xs font-extrabold text-slate-900">
                    {formatLegCost(leg.costEur, leg.costChf, mult)}
                  </span>
                </div>
                <div className="text-sm font-bold text-slate-900">
                  {leg.route}
                </div>
                <div className="text-xs text-slate-600">{leg.mode}</div>
                <div className="text-xs text-slate-500 pt-0.5">{leg.note}</div>
              </div>
            );
          })}
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                <th className="py-2.5 pr-3">Day</th>
                <th className="py-2.5 pr-3">Route</th>
                <th className="py-2.5 pr-3">Mode &amp; Operator</th>
                <th className="py-2.5 pr-3">Duration</th>
                <th className="py-2.5 pr-3">Est. Cost</th>
                <th className="py-2.5">Booking Tip</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {TRANSPORT_LEGS.map(leg => {
                const mult = leg.isGroupCost ? 1 : pax;
                return (
                  <tr key={leg.day + leg.route} className="hover:bg-slate-50">
                    <td className="py-3 pr-3 font-semibold text-slate-900 whitespace-nowrap">
                      {leg.day}
                    </td>
                    <td className="py-3 pr-3 font-medium text-slate-800">
                      {leg.route}
                    </td>
                    <td className="py-3 pr-3 text-slate-600">{leg.mode}</td>
                    <td className="py-3 pr-3 text-slate-600 whitespace-nowrap">
                      {leg.duration}
                    </td>
                    <td className="py-3 pr-3 font-bold text-slate-900 whitespace-nowrap">
                      {formatLegCost(leg.costEur, leg.costChf, mult)}
                    </td>
                    <td className="py-3 text-xs text-slate-500">{leg.note}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
