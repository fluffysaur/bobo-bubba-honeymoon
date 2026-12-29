import { ArrowUpRight, UtensilsCrossed } from 'lucide-react';
import { getFoodPicks } from '../data/food';
import { gmapsUrl } from '../lib/itinerary';
import { useItinerary } from '../lib/itineraryData';
import type { RegionTheme } from '../lib/region';
import type { SwapOptions } from '../types/itinerary';

interface FoodPicksProps {
  day: number;
  swaps: SwapOptions;
  theme: RegionTheme;
}

export function FoodPicks({ day, swaps, theme }: FoodPicksProps) {
  const { food } = useItinerary();
  const picks = getFoodPicks(day, swaps, food);
  if (picks.length === 0) return null;

  return (
    <section aria-label="Where to eat" className="rounded-[16px] bg-white border border-[#E7E1D8] px-4 py-3.5">
      <h3 className="flex items-center gap-2 mb-2.5 text-[13px] font-semibold" style={{ color: theme.text }}>
        <UtensilsCrossed aria-hidden="true" className="w-4 h-4" style={{ color: theme.accent }} />
        Where to eat
      </h3>
      <ul className="divide-y divide-[#F0EBE4]">
        {picks.map(pick => (
          <li key={`${pick.meal}-${pick.name}`} className="py-2.5 first:pt-0 last:pb-0">
            <div className="flex items-baseline justify-between gap-3">
              <div className="min-w-0 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.04em]" style={{ color: theme.accent }}>
                  {pick.meal}
                </span>
                <a
                  href={gmapsUrl(pick.mapQ)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 text-[14.5px] leading-snug font-semibold text-[#1C1917] hover:underline underline-offset-2"
                >
                  {pick.name}
                  <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5 text-[#8A817C]" />
                </a>
                {pick.splurge && (
                  <span className="text-[11.5px] px-2 rounded-full bg-[#FEF3C7] text-[#78350F] font-semibold">
                    Splurge
                  </span>
                )}
              </div>
              <span className="shrink-0 text-[12.5px] font-medium tabular-nums text-[#57534E]">{pick.price}</span>
            </div>
            <p className="text-[13px] leading-snug text-[#57534E] mt-0.5">{pick.note}</p>
          </li>
        ))}
      </ul>
      <p className="mt-2.5 text-[12px] text-[#8A817C]">Prices per person. Budget is €35 / CHF 45 each a day.</p>
    </section>
  );
}
