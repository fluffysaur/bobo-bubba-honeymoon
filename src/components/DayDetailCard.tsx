import { ArrowLeft, ArrowRight, Lightbulb } from 'lucide-react';
import { getRegionTheme } from '../lib/region';
import type { DayPlan, Stop, SwapOptions } from '../types/itinerary';
import { DayTimeline } from './DayTimeline';
import { FoodPicks } from './FoodPicks';
import { NightsBadge } from './RouteLabel';

interface DayDetailCardProps {
  day: DayPlan;
  activeStop: Stop;
  swaps: SwapOptions;
  direction: 'next' | 'prev';
  prevDay?: DayPlan;
  nextDay?: DayPlan;
  onPrevDay: () => void;
  onNextDay: () => void;
  onToggleBologna: (checked: boolean) => void;
  onToggleVerona: (checked: boolean) => void;
  onToggleGornergrat: (checked: boolean) => void;
  onToggleSchilthorn: (checked: boolean) => void;
}

interface PlanChoice {
  hint: string;
  options: Array<{ label: string; swapValue: boolean }>;
  current: boolean;
  onChange: (swapValue: boolean) => void;
}

export function DayDetailCard({
  day,
  activeStop,
  swaps,
  direction,
  prevDay,
  nextDay,
  onPrevDay,
  onNextDay,
  onToggleBologna,
  onToggleVerona,
  onToggleGornergrat,
  onToggleSchilthorn,
}: DayDetailCardProps) {
  const theme = getRegionTheme(day.stopId);

  const planChoices: Partial<Record<number, PlanChoice>> = {
    3: {
      hint: 'Winery tour adds ~S$210 for 2',
      options: [
        { label: 'Uffizi & Bologna', swapValue: true },
        { label: 'Tuscany Winery', swapValue: false },
      ],
      current: swaps.bologna,
      onChange: onToggleBologna,
    },
    12: {
      hint: 'Verona stopover adds 3 hours for lunch & the Arena',
      options: [
        { label: 'Straight to Como', swapValue: false },
        { label: 'Verona stopover', swapValue: true },
      ],
      current: swaps.verona,
      onChange: onToggleVerona,
    },
    15: {
      hint: 'Gornergrat adds ~S$200 for 2',
      options: [
        { label: 'Zmutt walk', swapValue: false },
        { label: 'Gornergrat', swapValue: true },
      ],
      current: swaps.gornergrat,
      onChange: onToggleGornergrat,
    },
    19: {
      hint: 'Schilthorn saves ~S$210 for 2',
      options: [
        { label: 'Schilthorn', swapValue: true },
        { label: 'Jungfraujoch', swapValue: false },
      ],
      current: swaps.schilthorn,
      onChange: onToggleSchilthorn,
    },
  };
  const planChoice = planChoices[day.day];

  const stepperClass =
    'rounded-[16px] bg-white border border-[#E7E1D8] px-4 py-3 transition hover:border-[#C7BEB4] active:scale-[0.97] disabled:opacity-35 disabled:pointer-events-none cursor-pointer';

  return (
    <article
      key={day.day}
      className={`space-y-5 ${
        direction === 'next' ? 'anim-day-next' : 'anim-day-prev'
      }`}
    >
      <header>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-1.5 text-[13px] font-semibold">
          <span style={{ color: theme.accent }}>{day.date}</span>
          <span className="inline-flex items-center gap-2 font-medium text-[#57534E]">
            {activeStop.name}
            {activeStop.nights > 0 && <NightsBadge nights={activeStop.nights} />}
          </span>
          {day.isMove && (
            <span className="text-[12px] px-2.5 py-0.5 rounded-full bg-[#FEF3C7] text-[#78350F]">
              Move base
            </span>
          )}
        </div>
        <h2 className="font-serif-editorial text-[30px] sm:text-[34px] leading-[1.08] tracking-[-0.01em] text-balance text-[#1C1917]">
          {day.title}
        </h2>
      </header>

      {planChoice && (
        <fieldset>
          <legend className="sr-only">Choose a plan for this day</legend>
          <div className="grid grid-cols-2 gap-1 p-1 rounded-[14px] bg-[#F3EFE8] border border-[#E7E1D8]">
            {planChoice.options.map(option => {
              const isSelected = option.swapValue === planChoice.current;
              return (
                <label
                  key={option.label}
                  className={`min-h-11 px-2 flex items-center justify-center rounded-[10px] text-center text-[13px] leading-tight font-semibold transition cursor-pointer has-focus-visible:outline-2 has-focus-visible:outline-[#1C1917] ${
                    isSelected ? 'text-white shadow-xs' : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                  style={isSelected ? { backgroundColor: theme.accent } : undefined}
                >
                  <input
                    type="radio"
                    name={`plan-day-${day.day}`}
                    className="sr-only"
                    checked={isSelected}
                    onChange={() => planChoice.onChange(option.swapValue)}
                  />
                  {option.label}
                </label>
              );
            })}
          </div>
          <p className="mt-1.5 px-1 text-[12.5px] text-[#57534E]">{planChoice.hint}</p>
        </fieldset>
      )}

      <DayTimeline day={day} fallbackImg={activeStop.img} theme={theme} />

      <FoodPicks day={day.day} swaps={swaps} theme={theme} />

      <div className="rounded-[16px] bg-[#F3EFE8] px-4 py-3.5 flex items-start gap-2.5 text-[13px] leading-relaxed text-[#57534E]">
        <Lightbulb aria-hidden="true" className="w-4 h-4 shrink-0 mt-0.5" style={{ color: theme.accent }} />
        <span>{day.tip}</span>
      </div>

      {/* Mobile changes day with the pill or a swipe instead. */}
      <div className="hidden lg:grid grid-cols-2 gap-3 pt-1">
        <button type="button" disabled={!prevDay} onClick={onPrevDay} className={`${stepperClass} text-left`}>
          <span className="flex items-center gap-1.5 text-[12px] font-medium text-[#8A817C]">
            <ArrowLeft aria-hidden="true" className="w-3.5 h-3.5" />
            {prevDay ? `Day ${prevDay.day}` : 'Previous'}
          </span>
          <span className="block text-[13px] font-semibold text-[#1C1917] truncate mt-0.5">
            {prevDay ? prevDay.date : 'Start of trip'}
          </span>
        </button>
        <button type="button" disabled={!nextDay} onClick={onNextDay} className={`${stepperClass} text-right`}>
          <span className="flex items-center justify-end gap-1.5 text-[12px] font-medium text-[#8A817C]">
            {nextDay ? `Day ${nextDay.day}` : 'Next'}
            <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
          </span>
          <span className="block text-[13px] font-semibold text-[#1C1917] truncate mt-0.5">
            {nextDay ? nextDay.date : 'Fly home'}
          </span>
        </button>
      </div>
    </article>
  );
}
