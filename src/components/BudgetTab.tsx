import { useMemo, useState } from 'react';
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
  onChangePax: (pax: PaxCount) => void;
  onChangeHotelTier: (tier: HotelTier) => void;
  onChangeDiningTier: (tier: DiningTier) => void;
  onChangeSwissPass: (pass: SwissPassStrategy) => void;
  onToggleChecklistItem: (id: string, done: boolean) => void;
}

type PrepSegment = 'checklist' | 'budget';

export function BudgetTab({
  pax,
  hotelTier,
  diningTier,
  swissPass,
  budget,
  checklist,
  onChangePax,
  onChangeHotelTier,
  onChangeDiningTier,
  onChangeSwissPass,
  onToggleChecklistItem,
}: BudgetTabProps) {
  const [segment, setSegment] = useState<PrepSegment>('checklist');

  const { flightsSgd, hotelSgd, diningSgd, transportSgd, excursionsSgd, total } =
    budget;
  const paxLabel = pax === 1 ? '1 Adult' : '2 Adults';

  const goalAmount = pax === 2 ? 10000 : 5000;
  const diff = total - goalAmount;
  const badgeColor = diff <= 1500 ? 'text-[#2E5442]' : 'text-[#9A6318]';

  const categories: BudgetChartCategory[] = useMemo(
    () => [
      { label: 'Flights (Confirmed)', val: flightsSgd, color: '#8A817C' },
      { label: 'Accommodation (20N)', val: hotelSgd, color: '#1C1917' },
      {
        label: 'Rail, 6D Car & Swiss Pass',
        val: transportSgd,
        color: '#3D5A80',
      },
      { label: 'Dining & Supermarkets', val: diningSgd, color: '#B85D43' },
      { label: 'Mountain Lifts & Sights', val: excursionsSgd, color: '#3F6F58' },
    ],
    [flightsSgd, hotelSgd, transportSgd, diningSgd, excursionsSgd],
  );

  const doneCount = checklist.filter(i => i.done).length;
  const donePct =
    checklist.length > 0 ? Math.round((doneCount / checklist.length) * 100) : 0;

  return (
    <section className="px-5 pt-5 lg:px-0 lg:pt-0 space-y-5">
      {/* Header Row + Inline 1P/2P Toggle */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-serif-editorial text-[32px] leading-none text-[#1C1917]">
            Prep
          </h2>
          <p className="text-xs text-[#8A817C] mt-1">
            Booking checklist &amp; all-in SGD budget
          </p>
        </div>

        <div className="inline-flex rounded-full bg-[#F3EFE8] p-0.5 border border-[#E7E1D8] text-xs font-semibold shrink-0">
          {([1, 2] as PaxCount[]).map(n => (
            <button
              key={n}
              type="button"
              onClick={() => onChangePax(n)}
              className={`px-3 py-1 rounded-full transition cursor-pointer ${
                pax === n
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-[#8A817C] hover:text-[#1C1917]'
              }`}
            >
              {n}P
            </button>
          ))}
        </div>
      </div>

      {/* Mobile 2-Way Segmented Control (Desktop shows both side-by-side) */}
      <div className="lg:hidden inline-flex w-full rounded-full bg-[#F3EFE8] p-1 border border-[#E7E1D8]/80">
        {(
          [
            { id: 'checklist', label: `Checklist (${doneCount}/${checklist.length})` },
            { id: 'budget', label: `Budget · S$${total.toLocaleString()}` },
          ] as Array<{ id: PrepSegment; label: string }>
        ).map(tab => {
          const active = segment === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSegment(tab.id)}
              className={`flex-1 px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                active
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Checklist Panel */}
        <div
          className={`lg:col-span-5 lg:order-2 card-editorial p-4 sm:p-5 space-y-4 ${
            segment === 'checklist' ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-[15px] font-semibold text-[#1C1917]">
                Booking &amp; July Prep
              </h3>
              <p className="text-xs text-[#8A817C]">
                Saved automatically in your browser
              </p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#EBF3EE] text-[#2E5442] border border-[#CFE2D7]">
              {doneCount}/{checklist.length} Done
            </span>
          </div>

          <div className="h-1.5 w-full rounded-full bg-[#F3EFE8] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#3F6F58] transition-all duration-300"
              style={{ width: `${donePct}%` }}
            />
          </div>

          <div className="space-y-2 lg:max-h-[460px] lg:overflow-y-auto scrollbar-thin lg:pr-1">
            {checklist.map(item => (
              <label
                key={item.id}
                className="flex items-start gap-3 p-3 rounded-xl bg-[#FAF8F5] border border-[#EFEAE2] hover:border-[#D6CFC5] cursor-pointer transition"
              >
                <input
                  type="checkbox"
                  className="mt-0.5 rounded accent-[#3F6F58]"
                  checked={item.done}
                  onChange={e =>
                    onToggleChecklistItem(item.id, e.target.checked)
                  }
                />
                <div
                  className={`flex-1 text-[13px] leading-snug ${
                    item.done ? 'line-through text-[#8A817C]' : 'text-[#1C1917]'
                  }`}
                >
                  {item.text}
                  <span className="ml-1.5 text-[10px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded bg-[#F3EFE8] text-[#8A817C]">
                    {item.cat}
                  </span>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Budget Panel */}
        <div
          className={`lg:col-span-7 lg:order-1 card-editorial p-4 sm:p-5 space-y-5 ${
            segment === 'budget' ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="flex flex-wrap items-end justify-between gap-3 pb-4 border-b border-[#EFEAE2]">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8A817C]">
                All-In Estimate · {paxLabel}
              </div>
              <div className="font-serif-editorial text-[36px] leading-none text-[#1C1917] mt-1">
                S${total.toLocaleString()}
              </div>
              <div className={`text-xs font-semibold mt-1 ${badgeColor}`}>
                {diff <= 0
                  ? `Under S$${goalAmount.toLocaleString()} goal!`
                  : `+S$${diff.toLocaleString()} above S$${goalAmount.toLocaleString()} goal`}
              </div>
            </div>
            <div className="text-xs text-[#8A817C] text-right">
              <div>Incl. S$3,860 flights</div>
              <div>€1 = S$1.50 · CHF 1 = S$1.62</div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div>
              <label
                htmlFor="sel-hotel"
                className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8A817C] mb-1.5"
              >
                Accommodation (20N)
              </label>
              <select
                id="sel-hotel"
                value={hotelTier}
                onChange={e => onChangeHotelTier(e.target.value as HotelTier)}
                className="w-full rounded-xl border border-[#E7E1D8] bg-[#FAF8F5] px-3 py-2 text-[13px] font-medium text-[#1C1917]"
              >
                <option value="gateway">
                  Gateway/Valley (~S$185/night)
                </option>
                <option value="hybrid">
                  Hybrid View-First (~S$225/night)
                </option>
                <option value="boutique">
                  Boutique Hotels (~S$320/night)
                </option>
              </select>
            </div>
            <div>
              <label
                htmlFor="sel-dining"
                className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8A817C] mb-1.5"
              >
                Dining Style
              </label>
              <select
                id="sel-dining"
                value={diningTier}
                onChange={e => onChangeDiningTier(e.target.value as DiningTier)}
                className="w-full rounded-xl border border-[#E7E1D8] bg-[#FAF8F5] px-3 py-2 text-[13px] font-medium text-[#1C1917]"
              >
                <option value="supermarket">
                  Supermarkets + Select Splurges
                </option>
                <option value="balanced">Balanced Cafes &amp; Trattorias</option>
                <option value="splurge">Full Restaurant Dining</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="sel-pass"
                className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8A817C] mb-1.5"
              >
                Swiss Rail Strategy
              </label>
              <select
                id="sel-pass"
                value={swissPass}
                onChange={e =>
                  onChangeSwissPass(e.target.value as SwissPassStrategy)
                }
                className="w-full rounded-xl border border-[#E7E1D8] bg-[#FAF8F5] px-3 py-2 text-[13px] font-medium text-[#1C1917]"
              >
                <option value="halffare">Half Fare Card (CHF 150)</option>
                <option value="stp">8-Day Travel Pass (CHF 439)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center pt-1">
            <BudgetChart categories={categories} />
            <div className="space-y-2 text-[13px]">
              {categories.map(category => {
                const pct = Math.round((category.val / total) * 100);
                return (
                  <div
                    key={category.label}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-[#FAF8F5] border border-[#EFEAE2]"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ background: category.color }}
                      />
                      <span className="font-medium text-[#57534E] truncate">
                        {category.label}
                      </span>
                    </div>
                    <div className="text-right shrink-0 ml-2">
                      <span className="font-semibold text-[#1C1917]">
                        S${category.val.toLocaleString()}
                      </span>
                      <span className="text-[11px] text-[#8A817C] ml-1">
                        ({pct}%)
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
