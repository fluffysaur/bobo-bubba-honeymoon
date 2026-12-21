import { useState } from 'react';
import { gmapsUrl } from '../lib/itinerary';
import { getRegionTheme } from '../lib/region';
import type { BulletItem, DayPlan, Stop, SwapOptions } from '../types/itinerary';

interface DayDetailCardProps {
  day: DayPlan;
  activeStop: Stop;
  swaps: SwapOptions;
  onPrevDay: () => void;
  onNextDay: () => void;
  onToggleBologna: (checked: boolean) => void;
  onToggleVerona: (checked: boolean) => void;
  onToggleSchilthorn: (checked: boolean) => void;
}

interface SlotCardProps {
  label: string;
  items: BulletItem[];
  accentColor: string;
}

function SlotCard({ label, items, accentColor }: SlotCardProps) {
  return (
    <div className="card-editorial p-4 sm:p-5">
      <div
        className="text-[11px] font-semibold uppercase tracking-[0.08em] mb-2.5"
        style={{ color: accentColor }}
      >
        {label}
      </div>
      <ul className="space-y-2.5">
        {items.map((item, idx) => (
          <li key={idx} className="flex items-start gap-2.5 text-[14px] leading-[1.5]">
            <span
              className="w-1.5 h-1.5 rounded-full mt-[8px] shrink-0 opacity-75"
              style={{ backgroundColor: accentColor }}
            />
            <div className="text-[#1C1917]">
              <span className="font-semibold">{item.lead}</span>
              {item.detail && (
                <span className="text-[#57534E]"> — {item.detail}</span>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function DayDetailCard({
  day,
  activeStop,
  swaps,
  onPrevDay,
  onNextDay,
  onToggleBologna,
  onToggleVerona,
  onToggleSchilthorn,
}: DayDetailCardProps) {
  const [tipOpen, setTipOpen] = useState(false);
  const [swapOpen, setSwapOpen] = useState(false);
  const theme = getRegionTheme(day.stopId);

  const hasSwap = day.day === 3 || day.day === 12 || day.day === 19;

  return (
    <article className="space-y-4">
      {/* Compact Rounded Hero */}
      <div className="relative h-[126px] sm:h-[156px] w-full rounded-[20px] overflow-hidden bg-[#E7E1D8] shadow-xs">
        <img
          src={activeStop.img}
          alt={activeStop.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/75 via-[#1C1917]/20 to-transparent" />

        <div className="absolute top-3 left-3.5 flex items-center gap-1.5">
          <span className="text-[11px] font-semibold tracking-wide px-2.5 py-1 rounded-full bg-black/40 text-white backdrop-blur-sm">
            Day {day.day} · {day.date}
          </span>
          {day.isMove && (
            <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#FEF3C7] text-[#78350F]">
              Move Base
            </span>
          )}
        </div>

        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          <button
            type="button"
            disabled={day.day === 1}
            onClick={onPrevDay}
            aria-label="Previous day"
            className="w-8 h-8 rounded-full bg-white/90 text-[#1C1917] flex items-center justify-center text-sm font-semibold hover:bg-white disabled:opacity-35 shadow-xs transition cursor-pointer disabled:cursor-default"
          >
            ←
          </button>
          <button
            type="button"
            disabled={day.day === 21}
            onClick={onNextDay}
            aria-label="Next day"
            className="w-8 h-8 rounded-full bg-white/90 text-[#1C1917] flex items-center justify-center text-sm font-semibold hover:bg-white disabled:opacity-35 shadow-xs transition cursor-pointer disabled:cursor-default"
          >
            →
          </button>
        </div>

        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between text-white/90">
          <span className="text-xs font-medium drop-shadow-xs">
            {activeStop.name}
            {activeStop.nights > 0 ? ` · ${activeStop.nights}N (${activeStop.dates})` : ''}
          </span>
        </div>
      </div>

      {/* Title + Standalone Transit Line */}
      <div className="space-y-1.5 pt-0.5">
        <h2 className="font-serif-editorial text-[28px] sm:text-[32px] leading-[1.12] tracking-[-0.01em] text-[#1C1917]">
          {day.title}
        </h2>
        <div className="flex items-start gap-2 text-[13px] leading-snug text-[#57534E]">
          <span className="shrink-0 mt-0.5" aria-hidden="true">
            🚆
          </span>
          <span>{day.transport}</span>
        </div>
      </div>

      {/* Quick-Tap Region-Tinted Google Maps Pin Chips */}
      {day.places.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-5 px-5 lg:mx-0 lg:px-0 lg:flex-wrap">
          {day.places.map(place => (
            <a
              key={place}
              href={gmapsUrl(place)}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition hover:brightness-95"
              style={{
                backgroundColor: theme.soft,
                color: theme.text,
                borderColor: theme.border,
              }}
            >
              <span aria-hidden="true">📍</span>
              <span>{place.split(',')[0]}</span>
              <span className="text-[10px] opacity-70">↗</span>
            </a>
          ))}
        </div>
      )}

      {/* 3 Soft White Grouped Timeline Cards */}
      <div className="space-y-3">
        <SlotCard label="Morning" items={day.morning} accentColor={theme.accent} />
        <SlotCard label="Afternoon" items={day.afternoon} accentColor={theme.accent} />
        <SlotCard label="Evening" items={day.evening} accentColor={theme.accent} />
      </div>

      {/* Collapsible Footer Pills: Planner Tip + Optional Swap */}
      <div className="space-y-2.5 pt-1">
        <div className="rounded-[16px] bg-[#F3EFE8] border border-[#E7E1D8]/80 overflow-hidden">
          <button
            type="button"
            onClick={() => setTipOpen(prev => !prev)}
            className="w-full px-4 py-3 flex items-center justify-between text-left text-[13px] font-medium text-[#57534E] hover:text-[#1C1917] transition cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <span aria-hidden="true">💡</span>
              <span>Planner Tip</span>
            </span>
            <span className="text-xs text-[#8A817C]">{tipOpen ? 'Hide' : 'Show'}</span>
          </button>
          {tipOpen && (
            <div className="px-4 pb-3.5 text-[13px] leading-relaxed text-[#57534E] border-t border-[#E7E1D8]/60 pt-2.5">
              {day.tip}
            </div>
          )}
        </div>

        {hasSwap && (
          <div
            className="rounded-[16px] border overflow-hidden"
            style={{
              backgroundColor: theme.soft,
              borderColor: theme.border,
            }}
          >
            <button
              type="button"
              onClick={() => setSwapOpen(prev => !prev)}
              className="w-full px-4 py-3 flex items-center justify-between text-left text-[13px] font-medium transition cursor-pointer"
              style={{ color: theme.text }}
            >
              <span className="flex items-center gap-2">
                <span aria-hidden="true">⇄</span>
                <span>Alternative Day Option</span>
              </span>
              <span className="text-xs opacity-75">{swapOpen ? 'Hide' : 'Configure'}</span>
            </button>
            {swapOpen && (
              <div
                className="px-4 pb-3.5 pt-2.5 border-t"
                style={{ borderColor: theme.border }}
              >
                {day.day === 3 && (
                  <label className="flex items-start gap-2.5 text-[13px] cursor-pointer text-[#1C1917]">
                    <input
                      type="checkbox"
                      className="mt-0.5 rounded accent-[#B85D43]"
                      checked={swaps.bologna}
                      onChange={e => onToggleBologna(e.target.checked)}
                    />
                    <span>
                      Swap Tuscany for <strong>Uffizi + Bologna Food Trip</strong> (37m fast train)
                    </span>
                  </label>
                )}
                {day.day === 12 && (
                  <label className="flex items-start gap-2.5 text-[13px] cursor-pointer text-[#1C1917]">
                    <input
                      type="checkbox"
                      className="mt-0.5 rounded accent-[#B85D43]"
                      checked={swaps.verona}
                      onChange={e => onToggleVerona(e.target.checked)}
                    />
                    <span>
                      Include <strong>3-hour Verona lunch &amp; Arena stopover</strong> en route
                    </span>
                  </label>
                )}
                {day.day === 19 && (
                  <label className="flex items-start gap-2.5 text-[13px] cursor-pointer text-[#1C1917]">
                    <input
                      type="checkbox"
                      className="mt-0.5 rounded accent-[#3D5A80]"
                      checked={swaps.schilthorn}
                      onChange={e => onToggleSchilthorn(e.target.checked)}
                    />
                    <span>
                      Choose <strong>Schilthorn over Jungfraujoch</strong> (saves ~S$225 for 2)
                    </span>
                  </label>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
