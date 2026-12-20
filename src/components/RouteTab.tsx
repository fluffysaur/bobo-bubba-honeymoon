import { useState } from 'react';
import { DAYS } from '../data/days';
import { STOPS } from '../data/stops';
import { getEffectiveDay, gmapsUrl } from '../lib/itinerary';
import type { DaySelection, SwapOptions } from '../types/itinerary';
import { DayDetailCard } from './DayDetailCard';
import { RouteMap } from './RouteMap';

interface RouteTabProps {
  isActive: boolean;
  selection: DaySelection;
  swaps: SwapOptions;
  onSelectDay: (selection: DaySelection) => void;
  onToggleBologna: (checked: boolean) => void;
  onToggleVerona: (checked: boolean) => void;
  onToggleSchilthorn: (checked: boolean) => void;
}

const BASE_STOPS = STOPS.filter(s => s.id !== 'bolzano');

export function RouteTab({
  isActive,
  selection,
  swaps,
  onSelectDay,
  onToggleBologna,
  onToggleVerona,
  onToggleSchilthorn,
}: RouteTabProps) {
  const [mobileMapOpen, setMobileMapOpen] = useState(true);

  const rawCurrent = DAYS.find(d => d.day === selection.day) ?? DAYS[0];
  const current = getEffectiveDay(rawCurrent, swaps);
  const activeStop = STOPS.find(s => s.id === current.stopId) ?? STOPS[0];
  const baseDays = DAYS.filter(d => d.stopId === current.stopId);

  return (
    <section className={isActive ? 'space-y-3' : 'hidden space-y-3'}>
      {/* Horizontal Base Strip + Day Pills */}
      <div className="bg-white rounded-2xl border border-slate-200 p-2.5 shadow-sm space-y-2">
        <div className="flex items-center gap-1.5 overflow-x-auto snap-x scrollbar-thin pb-1">
          {BASE_STOPS.map(stop => {
            const isCurrentBase = stop.id === current.stopId;
            const firstDay = DAYS.find(d => d.stopId === stop.id);
            return (
              <button
                key={stop.id}
                type="button"
                onClick={() =>
                  onSelectDay({
                    day: firstDay ? firstDay.day : 1,
                    shouldFly: true,
                    openPop: true,
                  })
                }
                className={`snap-start shrink-0 px-2.5 py-1.5 rounded-xl border text-left transition flex items-center gap-2 cursor-pointer ${
                  isCurrentBase
                    ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <span
                  className="w-5 h-5 rounded-full text-[11px] font-bold text-white flex items-center justify-center shrink-0"
                  style={{ background: stop.color }}
                >
                  {stop.num}
                </span>
                <div className="leading-tight">
                  <div className="text-xs font-bold whitespace-nowrap">
                    {stop.short}
                  </div>
                  <div
                    className={`text-[10px] whitespace-nowrap ${
                      isCurrentBase ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {stop.nights > 0 ? `${stop.nights}N · ${stop.dates}` : '31 Jul'}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1">
              {activeStop.name}:
            </span>
            {baseDays.map(d => {
              const active = d.day === current.day;
              return (
                <button
                  key={d.day}
                  type="button"
                  onClick={() =>
                    onSelectDay({ day: d.day, shouldFly: true, openPop: true })
                  }
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Day {d.day} ({d.date})
                  {d.isMove ? ' · 🧳 Move' : ''}
                </button>
              );
            })}
          </div>
          <a
            href={gmapsUrl(activeStop.mapQ)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-blue-600 hover:underline shrink-0"
          >
            📍 {activeStop.short} on Google Maps ↗
          </a>
        </div>
      </div>

      {/* Mobile Map Toggle (Hidden on Desktop) */}
      <div className="flex lg:hidden items-center justify-between bg-white rounded-xl border border-slate-200 px-3 py-2 shadow-sm">
        <span className="text-xs font-semibold text-slate-700">
          Interactive Route Map
        </span>
        <button
          type="button"
          onClick={() => setMobileMapOpen(prev => !prev)}
          className="text-xs font-bold text-blue-600 px-2.5 py-1 rounded-lg bg-blue-50 cursor-pointer"
        >
          {mobileMapOpen ? 'Hide Map' : 'Show Map'}
        </button>
      </div>

      {/* Split Grid: Map (Left) + Day Detail Card (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div
          className={`lg:col-span-7 ${mobileMapOpen ? '' : 'hidden lg:block'}`}
        >
          <RouteMap
            selection={selection}
            isVisible={isActive && mobileMapOpen}
            onSelectDay={onSelectDay}
          />
        </div>

        <div className="lg:col-span-5">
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
              if (current.day < 21) {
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
