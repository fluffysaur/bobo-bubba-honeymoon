import { CalendarDays, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useItinerary } from '../lib/itineraryData';
import { getRegionTheme, REGION_THEMES } from '../lib/region';
import type { DayPlan } from '../types/itinerary';

interface DayPillProps {
  day: DayPlan;
  isActive: boolean;
  onPickDay: (day: number) => void;
}

const POSITION =
  'lg:hidden fixed z-30 bottom-[calc(72px+env(safe-area-inset-bottom,0px))]';

/** Mobile day stepper above the tab bar; its middle opens a grid of every day. */
export function DayPill({ day, isActive, onPickDay }: DayPillProps) {
  const { days: DAYS, stops: STOPS } = useItinerary();
  const [isOpen, setIsOpen] = useState(false);
  const [isTucked, setIsTucked] = useState(false);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const currentDayRef = useRef<HTMLButtonElement | null>(null);

  // Tuck away while reading down, return on scroll up or near the top.
  useEffect(() => {
    setIsOpen(false);
    setIsTucked(false);
    if (!isActive) return;
    let lastY = window.scrollY;
    function onScroll() {
      // Clamp so iOS overscroll bounce doesn't read as a direction change.
      const maxY = document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.max(0, Math.min(window.scrollY, maxY));
      if (y >= 30 && Math.abs(y - lastY) < 6) return;
      setIsTucked(y >= 30 && y > lastY);
      if (y !== lastY) setIsOpen(false);
      lastY = y;
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isActive]);

  useEffect(() => {
    if (!isOpen) return;
    currentDayRef.current?.focus({ preventScroll: true });
    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== 'Escape') return;
      setIsOpen(false);
      window.requestAnimationFrame(() =>
        toggleRef.current?.focus({ preventScroll: true }),
      );
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  if (isOpen) {
    return (
      <>
        <div
          className="lg:hidden fixed inset-0 z-30"
          data-testid="day-grid-backdrop"
          onClick={() => setIsOpen(false)}
        />
        <div
          role="dialog"
          aria-label="Choose a day"
          className={`${POSITION} inset-x-3 max-w-md mx-auto rounded-[22px] bg-white border border-[#E7E1D8] p-3.5 shadow-xl anim-backdrop-in`}
        >
          <div className="flex items-center justify-between mb-1 pl-0.5">
            <span className="text-[15px] font-semibold text-[#1C1917]">Choose a day</span>
            <button
              type="button"
              aria-label="Close"
              onClick={() => setIsOpen(false)}
              className="w-11 h-11 -mr-1.5 -mt-1.5 rounded-full flex items-center justify-center text-[#57534E] active:scale-90 transition cursor-pointer"
            >
              <X aria-hidden="true" className="w-5 h-5" />
            </button>
          </div>
          <div className="flex gap-3.5 px-0.5 mb-2.5 text-xs font-medium text-[#57534E]">
            {Object.values(REGION_THEMES).map(region => (
              <span key={region.id} className="inline-flex items-center gap-1.5">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: region.accent }}
                />
                {region.label}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {DAYS.map(d => {
              const theme = getRegionTheme(d.stopId);
              const isCurrent = d.day === day.day;
              const stop = STOPS.find(s => s.id === d.stopId);
              return (
                <button
                  key={d.day}
                  ref={isCurrent ? currentDayRef : undefined}
                  type="button"
                  aria-label={`Day ${d.day}, ${d.date}, ${stop?.short ?? ''}`}
                  aria-current={isCurrent ? 'date' : undefined}
                  onClick={() => {
                    setIsOpen(false);
                    onPickDay(d.day);
                  }}
                  className="h-[50px] rounded-[13px] text-base font-semibold leading-tight active:scale-95 transition cursor-pointer"
                  style={
                    isCurrent
                      ? { backgroundColor: theme.accent, color: '#FFFFFF' }
                      : { backgroundColor: theme.soft, color: theme.text }
                  }
                >
                  <span className="block text-[10.5px] font-medium">D{d.day}</span>
                  {d.date.split(' ')[0]}
                </button>
              );
            })}
          </div>
        </div>
      </>
    );
  }

  const arrowClass =
    'h-[52px] w-[52px] flex items-center justify-center active:scale-90 transition disabled:opacity-30 cursor-pointer disabled:cursor-default';

  return (
    <div
      role="group"
      aria-label="Change day"
      inert={isTucked}
      className={`${POSITION} left-1/2 -translate-x-1/2 flex items-center rounded-full bg-[#1C1917] text-white shadow-lg transition duration-200 ease-out motion-reduce:transition-none ${
        isTucked ? 'translate-y-20 opacity-0' : ''
      }`}
    >
      <button
        type="button"
        aria-label="Previous day"
        disabled={day.day <= 1}
        onClick={() => onPickDay(day.day - 1)}
        className={arrowClass}
      >
        <ChevronLeft aria-hidden="true" className="w-5 h-5" />
      </button>
      <button
        ref={toggleRef}
        type="button"
        aria-label={`Day ${day.day}, ${day.date}. Show all days`}
        aria-haspopup="dialog"
        aria-expanded={false}
        onClick={() => setIsOpen(true)}
        className="h-[52px] px-4 flex items-center gap-2.5 border-x border-white/15 text-left whitespace-nowrap cursor-pointer"
      >
        <CalendarDays aria-hidden="true" className="w-[19px] h-[19px]" />
        <span className="min-w-[46px]">
          <span className="block text-[13.5px] leading-tight font-semibold">Day {day.day}</span>
          <span className="block text-[11.5px] leading-tight text-[#D6CFC5]">{day.date}</span>
        </span>
      </button>
      <button
        type="button"
        aria-label="Next day"
        disabled={day.day >= DAYS.length}
        onClick={() => onPickDay(day.day + 1)}
        className={arrowClass}
      >
        <ChevronRight aria-hidden="true" className="w-5 h-5" />
      </button>
    </div>
  );
}
