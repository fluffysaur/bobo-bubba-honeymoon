import { useState } from 'react';
import { TRANSPORT_LEGS } from '../data/transport';
import { CHF_TO_SGD, computeSwissPassComparison } from '../lib/budget';
import type { ExcursionOptions, PaxCount } from '../types/itinerary';

interface TransportTabProps {
  pax: PaxCount;
  excursions: ExcursionOptions;
  onChangePax: (pax: PaxCount) => void;
  onToggleExcursion: (key: keyof ExcursionOptions, checked: boolean) => void;
}

type TransitSegment = 'legs' | 'pass';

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
  const [segment, setSegment] = useState<TransitSegment>('legs');
  const [strategyOpen, setStrategyOpen] = useState(false);

  const { hfTotal, stpTotal, ptpTotal, winner, savings } =
    computeSwissPassComparison(pax, excursions);
  const paxLabel = pax === 1 ? '1 Adult' : '2 Adults';

  return (
    <section className="px-5 pt-5 lg:px-0 lg:pt-0 space-y-5">
      {/* Header Row + Inline 1P/2P Toggle */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-serif-editorial text-[32px] leading-none text-[#1C1917]">
            Transit
          </h2>
          <p className="text-xs text-[#8A817C] mt-1">
            Rail legs, Bolzano car rental &amp; Swiss pass math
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

      {/* 2-Way Segmented Control */}
      <div className="inline-flex w-full sm:w-auto rounded-full bg-[#F3EFE8] p-1 border border-[#E7E1D8]/80">
        {(
          [
            { id: 'legs', label: 'Route Legs' },
            { id: 'pass', label: 'Swiss Pass' },
          ] as Array<{ id: TransitSegment; label: string }>
        ).map(tab => {
          const active = segment === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSegment(tab.id)}
              className={`flex-1 sm:flex-none px-5 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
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

      {segment === 'legs' && (
        <div className="space-y-4">
          {/* Strategy Summary: Collapsible on mobile, 3-col grid on md+ */}
          <div className="md:hidden rounded-[16px] bg-[#F3EFE8] border border-[#E7E1D8]/80 overflow-hidden">
            <button
              type="button"
              onClick={() => setStrategyOpen(prev => !prev)}
              className="w-full px-4 py-3 flex items-center justify-between text-left text-[13px] font-medium text-[#57534E] cursor-pointer"
            >
              <span>Transport Strategy Overview (IT Rail · 6D Car · CH Rail)</span>
              <span className="text-xs text-[#8A817C]">
                {strategyOpen ? 'Hide' : 'Show'}
              </span>
            </button>
            {strategyOpen && (
              <div className="px-4 pb-4 pt-2 border-t border-[#E7E1D8]/70 space-y-3 text-xs text-[#57534E]">
                <div>
                  <span className="font-semibold text-[#964731]">Italy Rail (D1–6 &amp; D12–14):</span>{' '}
                  100% public transport via Frecciarossa &amp; Italo—no ZTL fines or garage fees.
                </div>
                <div>
                  <span className="font-semibold text-[#2E5442]">Dolomites 6D Car (D6–12):</span>{' '}
                  Same-station Bolzano pickup &amp; return (~€50–65/day) for early Braies &amp; high passes.
                </div>
                <div>
                  <span className="font-semibold text-[#2C4363]">Swiss Alps Rail (D14–20):</span>{' '}
                  Direct Varenna → Milan → Brig → Zermatt (5h 15m); saves ~S$280 vs St. Moritz detour.
                </div>
              </div>
            )}
          </div>

          <div className="hidden md:grid md:grid-cols-3 gap-4">
            <div className="card-editorial p-4">
              <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#B85D43]">
                Italy Rail &amp; Ferries (D1–6 &amp; D12–14)
              </div>
              <h3 className="text-[15px] font-semibold text-[#1C1917] mt-1">
                100% Public Transport
              </h3>
              <p className="text-[13px] text-[#57534E] leading-relaxed mt-1.5">
                Frecciarossa &amp; Italo link Rome, Florence, Cinque Terre, Verona,
                and Lake Como city-center to city-center—no ZTL fines or garage fees.
              </p>
            </div>
            <div className="card-editorial p-4">
              <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#3F6F58]">
                Dolomites (D6–12 · 6 Days)
              </div>
              <h3 className="text-[15px] font-semibold text-[#1C1917] mt-1">
                Compact Car in Bolzano
              </h3>
              <p className="text-[13px] text-[#57534E] leading-relaxed mt-1.5">
                Same-station pickup &amp; return in Bolzano (~€50–65/day, zero
                one-way fee). Essential for 07:00 Lago di Braies and passes.
              </p>
            </div>
            <div className="card-editorial p-4">
              <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#3D5A80]">
                Swiss Alps (D14–20 · 6 Nights)
              </div>
              <h3 className="text-[15px] font-semibold text-[#1C1917] mt-1">
                Direct Varenna → Zermatt + SBB
              </h3>
              <p className="text-[13px] text-[#57534E] leading-relaxed mt-1.5">
                Skipping the 1-night St. Moritz detour cuts a hotel move, halves
                travel time (5h 15m via Milan &amp; Brig), and saves ~S$280.
              </p>
            </div>
          </div>

          {/* Leg-by-Leg Section */}
          <div className="space-y-3">
            <div className="flex items-baseline justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#8A817C]">
                Leg-by-Leg Routes · {paxLabel}
              </h3>
              <span className="text-[11px] text-[#8A817C]">
                2nd class / Half Fare
              </span>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-3">
              {TRANSPORT_LEGS.map(leg => {
                const mult = leg.isGroupCost ? 1 : pax;
                return (
                  <div
                    key={leg.day + leg.route}
                    className="card-editorial p-4 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-[#8A817C]">
                        {leg.day} · {leg.duration}
                      </span>
                      <span className="text-xs font-bold text-[#1C1917] px-2.5 py-0.5 rounded-full bg-[#F3EFE8]">
                        {formatLegCost(leg.costEur, leg.costChf, mult)}
                      </span>
                    </div>
                    <div className="text-[14px] font-semibold text-[#1C1917]">
                      {leg.route}
                    </div>
                    <div className="text-xs text-[#57534E]">{leg.mode}</div>
                    <div className="text-xs text-[#8A817C] pt-0.5 leading-relaxed">
                      {leg.note}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block card-editorial p-5 overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#EFEAE2] text-[11px] uppercase tracking-[0.08em] text-[#8A817C]">
                    <th className="py-2.5 pr-3">Day</th>
                    <th className="py-2.5 pr-3">Route</th>
                    <th className="py-2.5 pr-3">Mode &amp; Operator</th>
                    <th className="py-2.5 pr-3">Duration</th>
                    <th className="py-2.5 pr-3">Est. Cost</th>
                    <th className="py-2.5">Booking Tip</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F3EFE8]">
                  {TRANSPORT_LEGS.map(leg => {
                    const mult = leg.isGroupCost ? 1 : pax;
                    return (
                      <tr
                        key={leg.day + leg.route}
                        className="hover:bg-[#FAF8F5]"
                      >
                        <td className="py-3.5 pr-3 font-semibold text-[#1C1917] whitespace-nowrap">
                          {leg.day}
                        </td>
                        <td className="py-3.5 pr-3 font-medium text-[#1C1917]">
                          {leg.route}
                        </td>
                        <td className="py-3.5 pr-3 text-[#57534E]">{leg.mode}</td>
                        <td className="py-3.5 pr-3 text-[#57534E] whitespace-nowrap">
                          {leg.duration}
                        </td>
                        <td className="py-3.5 pr-3 font-bold text-[#1C1917] whitespace-nowrap">
                          {formatLegCost(leg.costEur, leg.costChf, mult)}
                        </td>
                        <td className="py-3.5 text-xs text-[#8A817C]">
                          {leg.note}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {segment === 'pass' && (
        <div className="space-y-4">
          {/* Winner Banner */}
          <div className="rounded-[18px] bg-[#ECF1F7] border border-[#CFDCEB] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#3D5A80]">
                Recommended for {paxLabel} (Days 14–20)
              </div>
              <div className="text-[15px] font-semibold text-[#1C1917] mt-0.5">
                {winner} saves CHF {savings} (~S$
                {Math.round(savings * CHF_TO_SGD)})
              </div>
            </div>
            <span className="text-xs text-[#2C4363] font-medium">
              Toggle lifts below to recalculate
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Excursion Toggles */}
            <div className="lg:col-span-5 card-editorial p-4 sm:p-5 space-y-2.5">
              <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8A817C] mb-1">
                Mountain Lifts &amp; Day Trips
              </div>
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

            {/* 3 Comparison Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div
                className={`rounded-[18px] border p-4 transition ${
                  hfTotal <= stpTotal
                    ? 'border-[#3D5A80] bg-[#ECF1F7]/65'
                    : 'card-editorial'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#3D5A80]">
                    Half Fare Card
                  </span>
                  {hfTotal <= stpTotal && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#3D5A80] text-white">
                      BEST
                    </span>
                  )}
                </div>
                <div className="font-serif-editorial text-[32px] leading-tight text-[#1C1917] mt-1.5">
                  CHF {hfTotal}
                </div>
                <div className="text-xs font-medium text-[#57534E]">
                  ~S${Math.round(hfTotal * CHF_TO_SGD)}
                </div>
                <p className="text-xs text-[#8A817C] mt-2 leading-relaxed">
                  CHF 150/person + 50% off all SBB trains, boats &amp; lifts.
                </p>
              </div>

              <div
                className={`rounded-[18px] border p-4 transition ${
                  stpTotal < hfTotal
                    ? 'border-[#3D5A80] bg-[#ECF1F7]/65'
                    : 'card-editorial'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#57534E]">
                    8-Day Pass
                  </span>
                  {stpTotal < hfTotal && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#3D5A80] text-white">
                      BEST
                    </span>
                  )}
                </div>
                <div className="font-serif-editorial text-[32px] leading-tight text-[#1C1917] mt-1.5">
                  CHF {stpTotal}
                </div>
                <div className="text-xs font-medium text-[#57534E]">
                  ~S${Math.round(stpTotal * CHF_TO_SGD)}
                </div>
                <p className="text-xs text-[#8A817C] mt-2 leading-relaxed">
                  CHF 439/person (D14–20) · Hop-on rail convenience.
                </p>
              </div>

              <div className="card-editorial p-4">
                <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#8A817C]">
                  Point-to-Point
                </div>
                <div className="font-serif-editorial text-[32px] leading-tight text-[#1C1917] mt-1.5">
                  CHF {ptpTotal}
                </div>
                <div className="text-xs font-medium text-[#57534E]">
                  ~S${Math.round(ptpTotal * CHF_TO_SGD)}
                </div>
                <p className="text-xs text-[#8A817C] mt-2 leading-relaxed">
                  Un-discounted standard SBB fares &amp; mountain lifts.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
