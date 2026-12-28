import { useMemo } from 'react';
import type {
  BudgetBreakdown,
  DiningTier,
  HotelTier,
  SwissPassStrategy,
} from '../types/itinerary';
import { BUDGET_TARGET_SGD, CHF_TO_SGD, EUR_TO_SGD } from '../lib/budget';
import { BudgetChart, type BudgetChartCategory } from './BudgetChart';

interface BudgetTabProps {
  hotelTier: HotelTier;
  diningTier: DiningTier;
  swissPass: SwissPassStrategy;
  budget: BudgetBreakdown;
  onChangeHotelTier: (tier: HotelTier) => void;
  onChangeDiningTier: (tier: DiningTier) => void;
  onChangeSwissPass: (pass: SwissPassStrategy) => void;
}

const GOAL_AMOUNT = BUDGET_TARGET_SGD;

export function BudgetTab({
  hotelTier,
  diningTier,
  swissPass,
  budget,
  onChangeHotelTier,
  onChangeDiningTier,
  onChangeSwissPass,
}: BudgetTabProps) {
  const {
    flightsSgd,
    hotelSgd,
    diningSgd,
    transportSgd,
    excursionsSgd,
    souvenirsSgd,
    total,
  } = budget;

  const diff = total - GOAL_AMOUNT;
  const badgeColor = diff <= 0 ? 'text-[#2E5442]' : 'text-[#9A6318]';

  const categories: BudgetChartCategory[] = useMemo(
    () => [
      {
        label: 'Flights (SQ + CX)',
        note: 'SQ booked; CX at CHF 818 pp until paid',
        val: flightsSgd,
        color: '#8A817C',
      },
      {
        label: 'Accommodation (19N)',
        note:
          hotelTier === 'splurge'
            ? 'Spa Ortisei €500, lakefront Varenna €420 a night'
            : '€160–240 Italy, CHF 145–240 Swiss a night',
        val: hotelSgd,
        color: '#1C1917',
      },
      {
        label: 'Rail, Taxi, 6D Auto & Swiss Pass',
        note: 'Car €770 incl. fuel; Täsch shuttles',
        val: transportSgd,
        color: '#3D5A80',
      },
      {
        label: 'Dining & Cafes',
        note: 'Lunch, dinner & coffee; breakfast in room rate',
        val: diningSgd,
        color: '#B85D43',
      },
      {
        label: 'Lifts, Sights & Ferry',
        note: 'Colosseum, Accademia, lifts, Tre Cime toll',
        val: excursionsSgd,
        color: '#3F6F58',
      },
      {
        label: 'Souvenirs & Gifts',
        note: 'Set allowance for shopping and gifts',
        val: souvenirsSgd,
        color: '#C9A66B',
      },
    ],
    [
      hotelTier,
      flightsSgd,
      hotelSgd,
      transportSgd,
      diningSgd,
      excursionsSgd,
      souvenirsSgd,
    ],
  );

  return (
    <section className="max-w-3xl mx-auto px-5 pt-5 lg:px-0 lg:pt-0 space-y-8 anim-day-next">
      <div>
        <h2 className="font-serif-editorial text-[34px] leading-none text-[#1C1917]">
          Budget
        </h2>
        <p className="text-[13px] text-[#8A817C] mt-1.5">
          All-in SGD estimate for 2 adults (19 nights)
        </p>
      </div>

      <div className="card-editorial p-5 sm:p-6 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3 pb-5 border-b border-[#EFEAE2]">
          <div>
            <div className="fact-row text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8A817C]">
              <span>All-In Estimate</span>
              <span>2 Adults</span>
            </div>
            <div className="font-serif-editorial text-[40px] leading-none text-[#1C1917] mt-1.5">
              S${total.toLocaleString()}
            </div>
            <div className={`text-xs font-semibold mt-1.5 ${badgeColor}`}>
              {diff <= 0
                ? `S$${Math.abs(diff).toLocaleString()} buffer under S$${GOAL_AMOUNT.toLocaleString()} budget`
                : `+S$${diff.toLocaleString()} above S$${GOAL_AMOUNT.toLocaleString()} budget`}
            </div>
          </div>
          <div className="text-xs text-[#8A817C] text-right">
            <div>Incl. S${flightsSgd.toLocaleString()} flights (SQ + CX)</div>
            <div>€1 = S${EUR_TO_SGD}</div>
            <div>CHF 1 = S${CHF_TO_SGD}</div>
            <div>July rates est. Dec 2026</div>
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
              <option value="standard">Standard (~S$292/N)</option>
              <option value="splurge">+ Spa &amp; Lakefront (~S$380/N)</option>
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
              <option value="lean">Lean (€35 / CHF 45 pp/d)</option>
              <option value="comfort">Comfort (€45 / CHF 60 pp/d)</option>
              <option value="restaurants">Restaurants (€70 / CHF 90 pp/d)</option>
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
                    <span className="min-w-0">
                      <span className="block text-[#57534E] truncate">
                        {category.label}
                      </span>
                      <span className="block text-[11px] text-[#8A817C] truncate">
                        {category.note}
                      </span>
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
    </section>
  );
}
