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
  onChangePax: (pax: PaxCount) => void;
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
  onChangePax,
  onChangeHotelTier,
  onChangeDiningTier,
  onChangeSwissPass,
  onToggleChecklistItem,
}: BudgetTabProps) {
  const { flightsSgd, hotelSgd, diningSgd, transportSgd, excursionsSgd, total } =
    budget;
  const paxLabel = pax === 1 ? '1 Adult' : '2 Adults';

  const goalAmount = pax === 2 ? 15000 : 7500;
  const diff = total - goalAmount;
  const badgeColor = diff <= 0 ? 'text-[#2E5442]' : 'text-[#9A6318]';

  const categories: BudgetChartCategory[] = useMemo(
    () => [
      { label: 'Flights (SQ + CX)', val: flightsSgd, color: '#8A817C' },
      { label: 'Accommodation (19N)', val: hotelSgd, color: '#1C1917' },
      {
        label: 'Rail, Taxi, 6D Auto & Swiss Pass',
        val: transportSgd,
        color: '#3D5A80',
      },
      { label: 'Dining & Cafes', val: diningSgd, color: '#B85D43' },
      { label: 'Lifts, Sights, Winery & Boat', val: excursionsSgd, color: '#3F6F58' },
    ],
    [flightsSgd, hotelSgd, transportSgd, diningSgd, excursionsSgd],
  );

  const doneCount = checklist.filter(i => i.done).length;
  const donePct =
    checklist.length > 0 ? Math.round((doneCount / checklist.length) * 100) : 0;

  return (
    <section className="max-w-5xl mx-auto px-5 pt-5 lg:px-0 lg:pt-0 space-y-8 anim-day-next">
      {/* Header Row + 1P/2P Toggle */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-serif-editorial text-[34px] leading-none text-[#1C1917]">
            Budget &amp; Checklist
          </h2>
          <p className="text-[13px] text-[#8A817C] mt-1.5">
            All-in SGD estimate (19 nights) and July booking prep
          </p>
        </div>

        <div className="inline-flex rounded-full bg-[#F3EFE8] p-0.5 border border-[#E7E1D8] text-xs font-semibold shrink-0">
          {([1, 2] as PaxCount[]).map(n => (
            <button
              key={n}
              type="button"
              onClick={() => onChangePax(n)}
              className={`px-3.5 py-1.5 rounded-full transition cursor-pointer ${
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

      {/* Open Airy Flow: Budget + Checklist side-by-side on desktop, stacked cleanly on mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Budget Card */}
        <div className="lg:col-span-7 card-editorial p-5 sm:p-6 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3 pb-5 border-b border-[#EFEAE2]">
            <div>
              <div className="fact-row text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8A817C]">
                <span>All-In Estimate</span>
                <span>{paxLabel}</span>
              </div>
              <div className="font-serif-editorial text-[40px] leading-none text-[#1C1917] mt-1.5">
                S${total.toLocaleString()}
              </div>
              <div className={`text-xs font-semibold mt-1.5 ${badgeColor}`}>
                {diff <= 0
                  ? `S$${Math.abs(diff).toLocaleString()} buffer under S$${goalAmount.toLocaleString()} budget`
                  : `+S$${diff.toLocaleString()} above S$${goalAmount.toLocaleString()} budget`}
              </div>
            </div>
            <div className="text-xs text-[#8A817C] text-right">
              <div>Incl. S${flightsSgd.toLocaleString()} flights (SQ + CX)</div>
              <div>€1 = S$1.50</div>
              <div>CHF 1 = S$1.62</div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="sel-hotel"
                className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8A817C] mb-1.5"
              >
                Stay (19N)
              </label>
              <select
                id="sel-hotel"
                value={hotelTier}
                onChange={e => onChangeHotelTier(e.target.value as HotelTier)}
                className="w-full rounded-xl border border-[#E7E1D8] bg-[#FAF8F5] px-3 py-2 text-[13px] font-medium text-[#1C1917]"
              >
                <option value="midrange">Mid-Range (~S$215/N)</option>
                <option value="hero">Hero Splurge (~S$247/N)</option>
                <option value="boutique">All Boutique (~S$325/N)</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="sel-dining"
                className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8A817C] mb-1.5"
              >
                Dining
              </label>
              <select
                id="sel-dining"
                value={diningTier}
                onChange={e => onChangeDiningTier(e.target.value as DiningTier)}
                className="w-full rounded-xl border border-[#E7E1D8] bg-[#FAF8F5] px-3 py-2 text-[13px] font-medium text-[#1C1917]"
              >
                <option value="lean">Lean Hybrid (~S$30/d)</option>
                <option value="hybrid">Italy + Swiss Hybrid (~S$38/d)</option>
                <option value="splurge">Full Restaurants (~S$75/d)</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="sel-pass"
                className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8A817C] mb-1.5"
              >
                Swiss Rail
              </label>
              <select
                id="sel-pass"
                value={swissPass}
                onChange={e =>
                  onChangeSwissPass(e.target.value as SwissPassStrategy)
                }
                className="w-full rounded-xl border border-[#E7E1D8] bg-[#FAF8F5] px-3 py-2 text-[13px] font-medium text-[#1C1917]"
              >
                <option value="halffare">Half Fare (CHF 150)</option>
                <option value="stp">8-Day Pass (CHF 439)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center pt-1">
            <BudgetChart categories={categories} />
            <div className="space-y-2.5 text-[13px]">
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
                      <span className="text-[#57534E] truncate">
                        {category.label}
                      </span>
                    </div>
                    <div className="font-semibold text-[#1C1917] shrink-0 ml-2">
                      S${category.val.toLocaleString()}{' '}
                      <span className="text-[11px] font-normal text-[#8A817C]">
                        ({pct}%)
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Checklist Card */}
        <div className="lg:col-span-5 card-editorial p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-[16px] font-semibold text-[#1C1917]">
                Booking &amp; July Prep
              </h3>
              <p className="text-xs text-[#8A817C] mt-0.5">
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

          <div className="space-y-2.5">
            {checklist.map(item => (
              <label
                key={item.id}
                className="flex items-start gap-3 p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EFEAE2] hover:border-[#D6CFC5] cursor-pointer transition"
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
                  className={`flex-1 text-[13.5px] leading-snug ${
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
      </div>
    </section>
  );
}
