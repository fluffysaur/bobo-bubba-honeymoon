import { Clock } from 'lucide-react';
import { TRANSPORT_LEGS } from '../data/transport';
import { CHF_TO_SGD, computeSwissPassComparison } from '../lib/budget';
import type { ExcursionOptions, PaxCount } from '../types/itinerary';
import { RouteLabel, TravelIcon } from './RouteLabel';

interface TransportTabProps {
  pax: PaxCount;
  excursions: ExcursionOptions;
  onChangePax: (pax: PaxCount) => void;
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
    label: 'Optional: Lucerne Day Trip + Lake Brienz Boat',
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
  onChangePax,
  onToggleExcursion,
}: TransportTabProps) {
  const { hfTotal, stpTotal, ptpTotal, winner, savings } =
    computeSwissPassComparison(pax, excursions);
  const paxLabel = pax === 1 ? '1 Adult' : '2 Adults';

  return (
    <section className="max-w-4xl mx-auto px-5 pt-5 lg:px-0 lg:pt-0 space-y-8 anim-day-next">
      {/* Header Row + 1P/2P Toggle */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-serif-editorial text-[34px] leading-none text-[#1C1917]">
            Transit &amp; Swiss Pass
          </h2>
          <p className="text-[13px] text-[#8A817C] mt-1.5">
            Italy rail, 6-day Dolomites car, and SBB pass comparison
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

      {/* Swiss Pass Recommendation & Calculator */}
      <div className="space-y-4">
        <div className="rounded-[20px] bg-[#ECF1F7] border border-[#CFDCEB] p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <div className="flex flex-wrap gap-x-4 gap-y-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#3D5A80]">
              <span>Best Swiss Pass</span>
              <span className="fact-row font-medium">
                <span>{paxLabel}</span>
                <span>Days 14–20</span>
              </span>
            </div>
            <div className="font-serif-editorial text-[26px] leading-tight text-[#1C1917] mt-1">
              {winner} saves CHF {savings} (~S$
              {Math.round(savings * CHF_TO_SGD)})
            </div>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <div className="bg-white/85 rounded-xl px-3 py-2 border border-[#CFDCEB]">
              <div className="text-[#8A817C]">Half Fare</div>
              <div className="font-semibold text-[#1C1917]">CHF {hfTotal}</div>
            </div>
            <div className="bg-white/85 rounded-xl px-3 py-2 border border-[#CFDCEB]">
              <div className="text-[#8A817C]">8-Day Pass</div>
              <div className="font-semibold text-[#1C1917]">CHF {stpTotal}</div>
            </div>
            <div className="bg-white/65 rounded-xl px-3 py-2 border border-[#CFDCEB]/70">
              <div className="text-[#8A817C]">Point-to-Pt</div>
              <div className="font-semibold text-[#57534E]">CHF {ptpTotal}</div>
            </div>
          </div>
        </div>

        <div className="card-editorial p-5">
          <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8A817C] mb-3">
            Toggle Mountain Lifts to Recalculate
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {EXCURSION_ITEMS.map(item => (
              <label
                key={item.key}
                className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#FAF8F5] border border-[#EFEAE2] cursor-pointer hover:border-[#CFDCEB] transition"
              >
                <span className="flex items-center gap-2.5 text-[13px] font-medium text-[#1C1917]">
                  <input
                    type="checkbox"
                    className="rounded accent-[#3D5A80]"
                    checked={excursions[item.key]}
                    onChange={e =>
                      onToggleExcursion(item.key, e.target.checked)
                    }
                  />
                  {item.label}
                </span>
                <span className="text-[11px] text-[#8A817C] shrink-0">
                  {item.priceLabel}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Clean Single-Column Leg-by-Leg List */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
          <h3 className="fact-row text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8A817C]">
            <span>All Journey Legs</span>
            <span>{paxLabel}</span>
          </h3>
          <span className="text-[11px] text-[#8A817C]">
            Swiss legs show Half Fare rate
          </span>
        </div>

        <div className="card-editorial divide-y divide-[#EFEAE2] overflow-hidden">
          {TRANSPORT_LEGS.map(leg => {
            const mult = leg.isGroupCost ? 1 : pax;
            const costLabel = formatLegCost(leg.costEur, leg.costChf, mult);
            return (
              <div
                key={leg.day + leg.service}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[12px] text-[#57534E]">
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-[#8A817C]">
                      {leg.day}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <TravelIcon mode={leg.mode} className="w-3.5 h-3.5 text-[#8A817C]" />
                      {leg.service}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock aria-hidden="true" className="w-3.5 h-3.5 text-[#8A817C]" />
                      {leg.duration}
                    </span>
                  </div>
                  <div className="text-[15px] font-semibold text-[#1C1917] mt-0.5">
                    <RouteLabel places={leg.route} />
                  </div>
                  <div className="text-[12.5px] text-[#8A817C] mt-0.5">
                    {leg.note}
                  </div>
                </div>

                <div className="sm:text-right shrink-0">
                  <span className="inline-block text-[14px] font-semibold text-[#1C1917] bg-[#FAF8F5] border border-[#EFEAE2] px-3 py-1 rounded-full">
                    {costLabel}
                  </span>
                  {leg.isGroupCost && (
                    <div className="text-[10px] text-[#8A817C] mt-1">
                      total car + fuel
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
