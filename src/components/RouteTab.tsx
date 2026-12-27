import { useEffect, useRef, useState } from 'react';
import { DAYS } from '../data/days';
import { STOPS } from '../data/stops';
import { getEffectiveDay } from '../lib/itinerary';
import { getRegionTheme } from '../lib/region';
import type { DaySelection, SwapOptions, TabId } from '../types/itinerary';
import { DayDetailCard } from './DayDetailCard';
import { RouteMap } from './RouteMap';

interface RouteTabProps {
  activeTab: TabId;
  selection: DaySelection;
  swaps: SwapOptions;
  onSelectDay: (selection: DaySelection) => void;
  onSwitchToPlan: () => void;
  onToggleBologna: (checked: boolean) => void;
  onToggleVerona: (checked: boolean) => void;
  onToggleSchilthorn: (checked: boolean) => void;
}

export function RouteTab({
  activeTab,
  selection,
  swaps,
  onSelectDay,
  onSwitchToPlan,
  onToggleBologna,
  onToggleVerona,
  onToggleSchilthorn,
}: RouteTabProps) {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 1024px)').matches
      : true,
  );
  const activePillRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const rawCurrent = DAYS.find(d => d.day === selection.day) ?? DAYS[0];
  const current = getEffectiveDay(rawCurrent, swaps);
  const activeStop = STOPS.find(s => s.id === current.stopId) ?? STOPS[0];
  const regionTheme = getRegionTheme(current.stopId);

  useEffect(() => {
    activePillRef.current?.scrollIntoView({
      inline: 'center',
      block: 'nearest',
      behavior: 'smooth',
    });
  }, [current.day, activeTab]);

  const isRouteSectionActive = activeTab === 'plan' || activeTab === 'map';
  const isMapVisible =
    activeTab === 'map' || (isDesktop && activeTab === 'plan');

  return (
    <section className={isRouteSectionActive ? 'block' : 'hidden'}>
      {/* Sticky Region-Tinted Header + 20-Day Slim Date Ribbon */}
      <div
        className={`${
          activeTab === 'map' ? 'hidden lg:block' : 'block'
        } sticky top-0 lg:static z-20 backdrop-blur-md lg:backdrop-blur-none border-b lg:border lg:rounded-[18px] lg:mb-5 transition-colors`}
        style={{
          backgroundColor: regionTheme.headerBg,
          borderColor: regionTheme.border,
        }}
      >
        {/* Top Context Row */}
        <div className="px-5 lg:px-4 pt-3 pb-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: regionTheme.accent }}
            />
            <span className="text-[13px] font-semibold text-[#1C1917] truncate">
              {activeStop.name}
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span
              className="text-[11px] font-semibold uppercase tracking-[0.06em]"
              style={{ color: regionTheme.text }}
            >
              {regionTheme.label}
            </span>
            <span className="text-[11px] text-[#8A817C] font-medium">
              Day {current.day}/{DAYS.length}
            </span>
          </div>
        </div>

        {/* 20-Day Horizontal Date Ribbon */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar px-5 lg:px-4 pb-3 pt-0.5">
          {DAYS.map(d => {
            const isActive = d.day === current.day;
            const dTheme = getRegionTheme(d.stopId);
            const dayNum = d.date.split(' ')[0];
            return (
              <button
                key={d.day}
                ref={isActive ? activePillRef : null}
                type="button"
                onClick={() =>
                  onSelectDay({ day: d.day, shouldFly: true, openPop: true })
                }
                className={`shrink-0 flex flex-col items-center justify-center min-w-[44px] py-1.5 px-2 rounded-xl transition cursor-pointer ${
                  isActive
                    ? 'text-white shadow-xs'
                    : 'bg-white/75 text-[#57534E] hover:bg-white border border-[#E7E1D8]/70'
                }`}
                style={
                  isActive
                    ? { backgroundColor: dTheme.accent }
                    : undefined
                }
              >
                <span
                  className={`text-[10px] font-medium leading-none ${
                    isActive ? 'text-white/80' : 'text-[#8A817C]'
                  }`}
                >
                  D{d.day}
                </span>
                <span className="text-[13px] font-semibold leading-tight mt-0.5">
                  {dayNum}
                </span>
                <span
                  className="w-1 h-1 rounded-full mt-0.5"
                  style={{
                    backgroundColor: isActive
                      ? 'rgba(255,255,255,0.85)'
                      : d.isMove
                        ? dTheme.accent
                        : 'transparent',
                  }}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content: Map (Mobile full-screen tab / Desktop left 7 cols) + Editorial Day Sheet (Mobile Plan tab / Desktop right 5 cols) */}
      <div className="lg:grid lg:grid-cols-12 lg:gap-6 lg:items-start">
        <div
          className={`lg:col-span-7 lg:sticky lg:top-20 ${
            activeTab === 'map'
              ? 'block h-[calc(100dvh-60px)] lg:h-auto'
              : 'hidden lg:block'
          }`}
        >
          <RouteMap
            selection={selection}
            activeStop={activeStop}
            currentDay={current}
            isVisible={isMapVisible}
            onSelectDay={onSelectDay}
            onSwitchToPlan={onSwitchToPlan}
          />
        </div>

        <div
          className={`lg:col-span-5 ${
            activeTab === 'map' ? 'hidden lg:block' : 'block px-5 lg:px-0 pt-4 lg:pt-0'
          }`}
        >
          <DayDetailCard
            day={current}
            activeStop={activeStop}
            swaps={swaps}
            onPrevDay={() => {
              if (current.day > 1) {
                onSelectDay({
                  day: current.day - 1,
                  shouldFly: true,
                  openPop: true,
                });
              }
            }}
            onNextDay={() => {
              if (current.day < DAYS.length) {
                onSelectDay({
                  day: current.day + 1,
                  shouldFly: true,
                  openPop: true,
                });
              }
            }}
            onToggleBologna={onToggleBologna}
            onToggleVerona={onToggleVerona}
            onToggleSchilthorn={onToggleSchilthorn}
          />
        </div>
      </div>
    </section>
  );
}
