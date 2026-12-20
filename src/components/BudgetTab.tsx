import { useMemo } from 'react';
import type {
  BudgetBreakdown,
  ChecklistItem,
  DiningTier,
  HotelTier,
  PaxCount,
  SwissPassStrategy,
} from '../types/itinerary';
import { BudgetChart, type BudgetChartCategory } from './BudgetChart';

interface BudgetTabProps {
  pax: PaxCount;
  hotelTier: HotelTier;
  diningTier: DiningTier;
  swissPass: SwissPassStrategy;
  budget: BudgetBreakdown;
  checklist: ChecklistItem[];
  onChangeHotelTier: (tier: HotelTier) => void;
  onChangeDiningTier: (tier: DiningTier) => void;
  onChangeSwissPass: (pass: SwissPassStrategy) => void;
  onToggleChecklistItem: (id: string, done: boolean) => void;
}

export function BudgetTab({
  pax,
  hotelTier,
  diningTier,
  swissPass,
  budget,
  checklist,
  onChangeHotelTier,
  onChangeDiningTier,
  onChangeSwissPass,
  onToggleChecklistItem,
}: BudgetTabProps) {
  const { flightsSgd, hotelSgd, diningSgd, transportSgd, excursionsSgd, total } =
    budget;
  const paxLabel = pax === 1 ? '1 Adult' : '2 Adults';

  const diff = total - 10000 * (pax === 2 ? 1 : 0.5);
  const badgeColor = diff <= 1500 ? 'text-emerald-700' : 'text-amber-700';

  const categories: BudgetChartCategory[] = useMemo(
    () => [
      { label: 'Flights (Confirmed)', val: flightsSgd, color: '#64748b' },
      { label: 'Accommodation (20N)', val: hotelSgd, color: '#0f172a' },
      {
        label: 'Rail, 6D Car & Swiss Pass',
        val: transportSgd,
        color: '#2563eb',
      },
      { label: 'Dining & Supermarkets', val: diningSgd, color: '#e11d48' },
      { label: 'Mountain Lifts & Sights', val: excursionsSgd, color: '#059669' },
    ],
    [flightsSgd, hotelSgd, transportSgd, diningSgd, excursionsSgd],
  );

  const doneCount = checklist.filter(i => i.done).length;

  return (
    <section className="space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                All-In SGD Trip Budget (Incl. S$3,860 Flights)
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Rate: €1 = S$1.50 · CHF 1 = S$1.62 · For{' '}
                <span className="font-semibold text-slate-700">{paxLabel}</span>.
              </p>
            </div>
            <div className="text-right">
              <div className="text-xs text-slate-500">
                All-In Total (vs. S$10,000 Goal)
              </div>
              <div className="text-2xl font-extrabold text-slate-900">
                <span>S${total.toLocaleString()}</span>
                <span className={`block text-xs font-semibold ${badgeColor}`}>
                  {diff <= 0
                    ? 'Under S$10k!'
                    : `+S$${diff.toLocaleString()} above S$10k`}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div>
              <label
                htmlFor="sel-hotel"
                className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5"
              >
                Accommodation (20N)
              </label>
              <select
                id="sel-hotel"
                value={hotelTier}
                onChange={e => onChangeHotelTier(e.target.value as HotelTier)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-800"
              >
                <option value="gateway">
                  Gateway/Valley Budget (~S$185/night avg)
                </option>
                <option value="hybrid">
                  Hybrid View-First Apts (~S$225/night avg)
                </option>
                <option value="boutique">
                  Boutique Hotels (~S$320/night avg)
                </option>
              </select>
            </div>
            <div>
              <label
                htmlFor="sel-dining"
                className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5"
              >
                Dining Style
              </label>
              <select
                id="sel-dining"
                value={diningTier}
                onChange={e => onChangeDiningTier(e.target.value as DiningTier)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-800"
              >
                <option value="supermarket">
                  Coop/Migros/Esselunga + Select Splurges
                </option>
                <option value="balanced">Balanced Cafes &amp; Trattorias</option>
                <option value="splurge">Full Restaurant Dining</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="sel-pass"
                className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5"
              >
                Swiss Rail Strategy
              </label>
              <select
                id="sel-pass"
                value={swissPass}
                onChange={e =>
                  onChangeSwissPass(e.target.value as SwissPassStrategy)
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-800"
              >
                <option value="halffare">Half Fare Card (CHF 150)</option>
                <option value="stp">8-Day Swiss Travel Pass (CHF 439)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center pt-2">
            <BudgetChart categories={categories} />
            <div className="space-y-2 text-sm">
              {categories.map(category => {
                const pct = Math.round((category.val / total) * 100);
                return (
                  <div
                    key={category.label}
                    className="flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-100"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="w-3 h-3 rounded-full inline-block"
                        style={{ background: category.color }}
                      />
                      <span className="font-medium text-slate-700">
                        {category.label}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-slate-900">
                        S${category.val.toLocaleString()}
                      </span>
                      <span className="text-xs text-slate-400 ml-1">
                        ({pct}%)
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                Booking &amp; July Prep Checklist
              </h2>
              <p className="text-xs text-slate-500">
                Saves automatically in your browser.
              </p>
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              {doneCount}/{checklist.length} Done
            </span>
          </div>
          <div className="space-y-2 max-h-[420px] overflow-y-auto scrollbar-thin pr-1">
            {checklist.map(item => (
              <label
                key={item.id}
                className="flex items-start gap-2.5 p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer"
              >
                <input
                  type="checkbox"
                  className="mt-0.5 rounded text-emerald-600"
                  checked={item.done}
                  onChange={e =>
                    onToggleChecklistItem(item.id, e.target.checked)
                  }
                />
                <div
                  className={`flex-1 text-sm ${
                    item.done ? 'line-through text-slate-400' : 'text-slate-800'
                  }`}
                >
                  {item.text}
                  <span className="ml-1.5 text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-slate-100 text-slate-500">
                    {item.cat}
                  </span>
                </div>
              </label>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
