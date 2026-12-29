import { ArrowUpRight, ChevronDown, Map as MapIcon } from 'lucide-react';
import { WANDERLOG_URL } from '../data/links';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useDaySwipe } from '../hooks/useDaySwipe';
import { formatNights, getEffectiveDay } from '../lib/itinerary';
import { useItinerary } from '../lib/itineraryData';
import { getRegionTheme } from '../lib/region';
import type { DayPlan, DaySelection, Stop, SwapOptions, TabId } from '../types/itinerary';
import { DayDetailCard } from './DayDetailCard';
import { DayPill } from './DayPill';
import { NightsBadge } from './RouteLabel';
import { RouteMap } from './RouteMap';

interface RouteTabProps {
  activeTab: TabId;
  selection: DaySelection;
  swaps: SwapOptions;
  onSelectDay: (selection: DaySelection) => void;
  onToggleBologna: (checked: boolean) => void;
  onToggleVerona: (checked: boolean) => void;
  onToggleGornergrat: (checked: boolean) => void;
  onToggleSchilthorn: (checked: boolean) => void;
}

interface StopGroup {
  stop: Stop;
  days: DayPlan[];
}

export function RouteTab({
  activeTab,
  selection,
  swaps,
  onSelectDay,
  onToggleBologna,
  onToggleVerona,
  onToggleGornergrat,
  onToggleSchilthorn,
}: RouteTabProps) {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 1024px)').matches
      : true,
  );
  const [stopSheetOpen, setStopSheetOpen] = useState(false);
  const [mapSheetOpen, setMapSheetOpen] = useState(false);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const prevDayNumRef = useRef(selection.day);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Every day change starts at the top, animating from the matching side.
  useLayoutEffect(() => {
    if (selection.day !== prevDayNumRef.current) {
      setDirection(selection.day >= prevDayNumRef.current ? 'next' : 'prev');
      prevDayNumRef.current = selection.day;
      window.scrollTo(0, 0);
    }
  }, [selection.day]);

  const { stops: STOPS, days: DAYS, dayAlts } = useItinerary();

  const stopGroups = useMemo<StopGroup[]>(() => {
    return STOPS.map(stop => ({
      stop,
      days: DAYS.filter(d => d.stopId === stop.id),
    })).filter(group => group.days.length > 0);
  }, [STOPS, DAYS]);

  // Remount the map only when what it draws at mount changes.
  const mapKey = useMemo(
    () => STOPS.map(s => [s.id, s.num, s.lat, s.lng, s.name, s.dates, s.nights, s.tag, s.mapQ].join(':')).join('|'),
    [STOPS],
  );

  const rawCurrent = DAYS.find(d => d.day === selection.day) ?? DAYS[0];
  const current = getEffectiveDay(rawCurrent, swaps, dayAlts);
  const activeStop = STOPS.find(s => s.id === current.stopId) ?? STOPS[0];
  const regionTheme = getRegionTheme(current.stopId);

  const prevDay = DAYS.find(d => d.day === current.day - 1);
  const nextDay = DAYS.find(d => d.day === current.day + 1);

  // Keyboard navigation (← / →) on desktop when Trip tab is active
  useEffect(() => {
    if (activeTab !== 'plan') return;
    function onKeyDown(e: KeyboardEvent) {
      if (document.querySelector('dialog[open]')) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'SELECT' ||
          target.tagName === 'TEXTAREA')
      ) {
        return;
      }
      if (e.key === 'Escape') {
        setStopSheetOpen(false);
        setMapSheetOpen(false);
      } else if (e.key === 'ArrowLeft' && selection.day > 1) {
        onSelectDay({ day: selection.day - 1, shouldFly: true, openPop: true });
      } else if (e.key === 'ArrowRight' && selection.day < DAYS.length) {
        onSelectDay({ day: selection.day + 1, shouldFly: true, openPop: true });
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab, selection.day, onSelectDay, DAYS.length]);

  function handlePickDay(dayNum: number) {
    onSelectDay({ day: dayNum, shouldFly: true, openPop: true });
    setStopSheetOpen(false);
  }

  const swipe = useDaySwipe({
    day: current.day,
    hasPrev: Boolean(prevDay),
    hasNext: Boolean(nextDay),
    onPrev: () => handlePickDay(current.day - 1),
    onNext: () => handlePickDay(current.day + 1),
  });

  const isRouteSectionActive = activeTab === 'plan';
  const isMapVisible =
    isRouteSectionActive && (isDesktop || mapSheetOpen);

  return (
    <section className={isRouteSectionActive ? 'block' : 'hidden'}>
      {/* Mobile Minimal Sticky Top Bar: Stop Picker Chip + Map Sheet Button */}
      <div className="lg:hidden sticky top-0 z-20 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#EFEAE2] px-5 py-3 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setStopSheetOpen(true)}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold transition active:scale-95 cursor-pointer min-w-0"
          style={{
            backgroundColor: regionTheme.soft,
            color: regionTheme.text,
            border: `1px solid ${regionTheme.border}`,
          }}
        >
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: regionTheme.accent }}
          />
          <span className="truncate">{activeStop.short}</span>
          {activeStop.nights > 0 && <NightsBadge nights={activeStop.nights} />}
          <ChevronDown aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
        </button>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[11px] font-semibold text-[#8A817C]">
            D{current.day}/{DAYS.length}
          </span>
          <button
            type="button"
            onClick={() => setMapSheetOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white border border-[#E7E1D8] text-[#1C1917] shadow-2xs active:scale-95 transition cursor-pointer"
          >
            <MapIcon aria-hidden="true" className="w-3.5 h-3.5" />
            <span>Map</span>
          </button>
          <a
            href={WANDERLOG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold bg-white border border-[#E7E1D8] text-[#1C1917] shadow-2xs active:scale-95 transition"
          >
            <span>Wanderlog</span>
            <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Desktop 3-Column Workspace: Left Stop Sidebar (2 cols) + Center Reading (5 cols) + Right Sticky Map (5 cols) */}
      <div className="lg:grid lg:grid-cols-12 lg:gap-7 lg:items-start">
        {/* Desktop Left Stop Index Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 xl:col-span-3 lg:sticky lg:top-20">
          <div className="card-editorial p-3 space-y-1 max-h-[calc(100dvh-108px)] overflow-y-auto scrollbar-thin">
            <div className="px-2.5 pt-1 pb-2 flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8A817C]">
                Trip Chapters
              </span>
              <span className="text-[11px] text-[#8A817C]">
                {stopGroups.length} stops
              </span>
            </div>

            {stopGroups.map(({ stop, days }) => {
              const isStopActive = stop.id === activeStop.id;
              const sTheme = getRegionTheme(stop.id);
              return (
                <div
                  key={stop.id}
                  className={`rounded-2xl transition ${
                    isStopActive
                      ? 'bg-[#FAF8F5] border border-[#E7E1D8]/90 p-2'
                      : 'p-1'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handlePickDay(days[0].day)}
                    className={`w-full flex items-center gap-2.5 px-2 py-1.5 rounded-xl text-left transition cursor-pointer ${
                      isStopActive
                        ? ''
                        : 'hover:bg-[#F3EFE8]/70'
                    }`}
                  >
                    <img
                      src={stop.img}
                      alt={stop.short}
                      className="w-8 h-8 rounded-lg object-cover shrink-0 bg-[#E7E1D8]"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-[13px] font-semibold text-[#1C1917] truncate">
                        {stop.short}
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-[#8A817C]">
                        <span className="truncate">{stop.dates}</span>
                        {stop.nights > 0 && <NightsBadge nights={stop.nights} />}
                      </div>
                    </div>
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{
                        backgroundColor: isStopActive
                          ? sTheme.accent
                          : 'transparent',
                      }}
                    />
                  </button>

                  {isStopActive && (
                    <div className="mt-1.5 pl-1 space-y-1">
                      {days.map(d => {
                        const isDayActive = d.day === current.day;
                        return (
                          <button
                            key={d.day}
                            type="button"
                            onClick={() => handlePickDay(d.day)}
                            className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl text-left text-xs transition cursor-pointer ${
                              isDayActive
                                ? 'text-white font-semibold shadow-2xs'
                                : 'text-[#57534E] hover:bg-white'
                            }`}
                            style={
                              isDayActive
                                ? { backgroundColor: sTheme.accent }
                                : undefined
                            }
                          >
                            <span className="shrink-0 w-6 font-semibold">D{d.day}</span>
                            <span className="truncate flex-1">{d.title}</span>
                            <span
                              className={`text-[10px] shrink-0 ${
                                isDayActive ? 'text-white/80' : 'text-[#8A817C]'
                              }`}
                            >
                              {d.date}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </aside>

        {/* Center Airy Editorial Day Reading Column */}
        <div
          ref={swipe.ref}
          {...swipe.handlers}
          className="lg:col-span-5 px-5 lg:px-0 pt-5 lg:pt-0 pb-16 lg:pb-0 touch-pan-y touch-pinch-zoom lg:touch-auto"
        >
          <DayDetailCard
            day={current}
            activeStop={activeStop}
            swaps={swaps}
            direction={direction}
            prevDay={prevDay}
            nextDay={nextDay}
            onPrevDay={() => {
              if (prevDay) handlePickDay(prevDay.day);
            }}
            onNextDay={() => {
              if (nextDay) handlePickDay(nextDay.day);
            }}
            onToggleBologna={onToggleBologna}
            onToggleVerona={onToggleVerona}
            onToggleGornergrat={onToggleGornergrat}
            onToggleSchilthorn={onToggleSchilthorn}
          />
        </div>

        {/* Right Sticky Map on Desktop / Spring Bottom Sheet on Mobile (always mounted for Leaflet + OSRM!) */}
        <div
          className={
            mapSheetOpen
              ? 'fixed inset-0 z-50 bg-[#1C1917]/40 backdrop-blur-[2px] flex items-end lg:static lg:inset-auto lg:z-auto lg:bg-transparent lg:backdrop-blur-none lg:block lg:col-span-4 lg:sticky lg:top-20 anim-backdrop-in lg:animate-none'
              : 'hidden lg:block lg:col-span-4 lg:sticky lg:top-20'
          }
          onClick={e => {
            if (!isDesktop && e.target === e.currentTarget) {
              setMapSheetOpen(false);
            }
          }}
        >
          <div
            className={
              mapSheetOpen
                ? 'w-full h-[82dvh] bg-[#FAF8F5] rounded-t-[26px] p-4 flex flex-col shadow-2xl anim-sheet-up lg:animate-none lg:h-auto lg:bg-transparent lg:rounded-none lg:p-0 lg:shadow-none lg:block'
                : 'w-full'
            }
          >
            {/* Mobile Sheet Handle & Header */}
            <div className="lg:hidden flex flex-col items-center mb-3 shrink-0">
              <div className="w-10 h-1 rounded-full bg-[#D6CFC5] mb-3" />
              <div className="w-full flex items-center justify-between">
                <div>
                  <div className="text-[15px] font-semibold text-[#1C1917]">
                    {activeStop.name} route map
                  </div>
                  <div className="fact-row text-xs text-[#8A817C]">
                    <span>Day {current.day}</span>
                    <span>{current.date}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMapSheetOpen(false)}
                  className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#F3EFE8] text-[#1C1917] active:scale-95 transition cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>

            <div className="flex-1 min-h-0 lg:flex-none rounded-[18px] overflow-hidden lg:overflow-visible">
              <RouteMap
                key={mapKey}
                selection={selection}
                activeStop={activeStop}
                currentDay={current}
                isVisible={isMapVisible}
                focusStopOnShow={!isDesktop}
                onSelectDay={sel => {
                  onSelectDay(sel);
                }}
                onSwitchToPlan={() => setMapSheetOpen(false)}
              />
            </div>
          </div>
        </div>
      </div>

      <DayPill
        day={current}
        isActive={isRouteSectionActive}
        onPickDay={handlePickDay}
      />

      {/* Mobile Stop Picker Spring Bottom Sheet */}
      {stopSheetOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-[#1C1917]/40 backdrop-blur-[2px] flex items-end anim-backdrop-in"
          onClick={e => {
            if (e.target === e.currentTarget) setStopSheetOpen(false);
          }}
        >
          <div className="w-full max-h-[82dvh] bg-[#FAF8F5] rounded-t-[26px] px-5 pt-3 pb-8 flex flex-col shadow-2xl anim-sheet-up">
            <div className="w-10 h-1 rounded-full bg-[#D6CFC5] mx-auto mb-3 shrink-0" />
            <div className="flex items-center justify-between mb-4 shrink-0">
              <div>
                <h3 className="font-serif-editorial text-[24px] leading-none text-[#1C1917]">
                  Jump to Stop
                </h3>
                <p className="text-xs text-[#8A817C] mt-1">
                  11–30 Jul, 20 days across Italy &amp; Switzerland
                </p>
              </div>
              <button
                type="button"
                onClick={() => setStopSheetOpen(false)}
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#F3EFE8] text-[#1C1917] active:scale-95 transition cursor-pointer"
              >
                Close
              </button>
            </div>

            <div className="overflow-y-auto space-y-2.5 pr-0.5">
              {stopGroups.map(({ stop, days }) => {
                const isStopActive = stop.id === activeStop.id;
                const sTheme = getRegionTheme(stop.id);
                return (
                  <div
                    key={stop.id}
                    className={`rounded-[18px] p-3 border transition ${
                      isStopActive
                        ? 'bg-white border-[#D6CFC5] shadow-xs'
                        : 'bg-white/75 border-[#EFEAE2]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handlePickDay(days[0].day)}
                      className="w-full flex items-center gap-3 text-left cursor-pointer"
                    >
                      <img
                        src={stop.img}
                        alt={stop.name}
                        className="w-11 h-11 rounded-xl object-cover shrink-0 bg-[#E7E1D8]"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-[14px] font-semibold text-[#1C1917] truncate">
                          {stop.name}
                        </div>
                        <div className="fact-row text-xs text-[#8A817C]">
                          <span>{stop.dates}</span>
                          <span>{stop.nights > 0 ? formatNights(stop.nights) : 'Fly out'}</span>
                        </div>
                      </div>
                      <span
                        className="text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full shrink-0"
                        style={{
                          backgroundColor: sTheme.soft,
                          color: sTheme.text,
                        }}
                      >
                        {stop.country}
                      </span>
                    </button>

                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {days.map(d => {
                        const isDayActive = d.day === current.day;
                        return (
                          <button
                            key={d.day}
                            type="button"
                            onClick={() => handlePickDay(d.day)}
                            className={`px-3 py-1 rounded-full text-xs font-medium transition active:scale-95 cursor-pointer ${
                              isDayActive
                                ? 'text-white shadow-2xs'
                                : 'bg-[#FAF8F5] text-[#57534E] border border-[#E7E1D8]'
                            }`}
                            style={
                              isDayActive
                                ? { backgroundColor: sTheme.accent }
                                : undefined
                            }
                          >
                            <span className="font-semibold mr-1.5">D{d.day}</span>
                            {d.date}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
