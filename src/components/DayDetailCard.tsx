import { useState } from 'react';
import { getPlacePhoto } from '../data/places';
import { gmapsUrl } from '../lib/itinerary';
import { getRegionTheme } from '../lib/region';
import type { BulletItem, DayPlan, Stop, SwapOptions } from '../types/itinerary';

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
  onToggleSchilthorn: (checked: boolean) => void;
}

interface TimelineSectionProps {
  label: string;
  items: BulletItem[];
  accentColor: string;
  isFirst?: boolean;
}

function TimelineSection({
  label,
  items,
  accentColor,
  isFirst = false,
}: TimelineSectionProps) {
  if (items.length === 0) return null;
  return (
    <div className={isFirst ? '' : 'border-t border-[#EFEAE2] pt-4'}>
      <div
        className="text-[11px] font-semibold uppercase tracking-[0.09em] mb-2.5"
        style={{ color: accentColor }}
      >
        {label}
      </div>
      <ul className="space-y-2.5">
        {items.map((item, idx) => (
          <li
            key={idx}
            className="flex items-start gap-2.5 text-[14.5px] leading-[1.55]"
          >
            <span
              className="w-1.5 h-1.5 rounded-full mt-[9px] shrink-0 opacity-75"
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

interface PlacePhotoCardProps {
  place: string;
  fallbackImg: string;
  index: number;
  total: number;
}

function PlacePhotoCard({
  place,
  fallbackImg,
  index,
  total,
}: PlacePhotoCardProps) {
  const meta = getPlacePhoto(place, fallbackImg);
  const [failed, setFailed] = useState(false);

  return (
    <a
      href={gmapsUrl(place)}
      target="_blank"
      rel="noopener noreferrer"
      className="anim-place-card group relative shrink-0 w-[236px] sm:w-[248px] h-[156px] rounded-[20px] overflow-hidden bg-[#E7E1D8] shadow-xs active:scale-[0.97] transition-transform"
      style={{ animationDelay: `${index * 45}ms` }}
    >
      {!failed ? (
        <img
          src={meta.img}
          alt={meta.label}
          loading={index === 0 ? 'eager' : 'lazy'}
          onError={() => setFailed(true)}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center bg-[#F3EFE8] border border-dashed border-[#D6CFC5] text-[#8A817C] px-4 text-center">
          <span className="text-xs font-medium">Photo unavailable</span>
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/80 via-[#1C1917]/15 to-transparent pointer-events-none" />

      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
        <span className="text-[10px] font-semibold tracking-wide px-2.5 py-0.5 rounded-full bg-black/40 text-white backdrop-blur-xs">
          {index + 1} of {total}
        </span>
        <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-white/90 text-[#1C1917] shadow-xs">
          Maps ↗
        </span>
      </div>

      <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
        <div className="text-[14px] font-semibold leading-snug line-clamp-2 drop-shadow-xs">
          {meta.label}
        </div>
      </div>
    </a>
  );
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
  onToggleSchilthorn,
}: DayDetailCardProps) {
  const theme = getRegionTheme(day.stopId);
  const hasSwap = day.day === 3 || day.day === 12 || day.day === 19;

  return (
    <article
      key={day.day}
      className={`space-y-5 ${
        direction === 'next' ? 'anim-day-next' : 'anim-day-prev'
      }`}
    >
      {/* Place-Photos-First Horizontal Carousel */}
      {day.places.length > 0 ? (
        <div
          data-no-swipe
          className="flex items-stretch gap-3 overflow-x-auto no-scrollbar -mx-5 px-5 lg:mx-0 lg:px-0 pb-1"
        >
          {day.places.map((place, idx) => (
            <PlacePhotoCard
              key={place}
              place={place}
              fallbackImg={activeStop.img}
              index={idx}
              total={day.places.length}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-[20px] bg-[#F3EFE8] border border-dashed border-[#E7E1D8] px-5 py-7 text-center text-[13px] text-[#8A817C]">
          No sightseeing places pinned on this travel day.
        </div>
      )}

      {/* Airy Editorial Header */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.08em]">
          <span style={{ color: theme.accent }}>
            Day {day.day} · {day.date}
          </span>
          <span className="text-[#C7BEB4]">·</span>
          <span className="text-[#8A817C]">
            {activeStop.name}
            {activeStop.nights > 0 ? ` (${activeStop.nights}N)` : ''}
          </span>
          {day.isMove && (
            <span className="normal-case tracking-normal px-2.5 py-0.5 rounded-full bg-[#FEF3C7] text-[#78350F]">
              Move Base
            </span>
          )}
        </div>

        <h2 className="font-serif-editorial text-[30px] sm:text-[34px] leading-[1.08] tracking-[-0.01em] text-[#1C1917]">
          {day.title}
        </h2>

        <div className="flex items-start gap-2 text-[13.5px] leading-snug text-[#57534E]">
          <span className="shrink-0 mt-0.5" aria-hidden="true">
            🚆
          </span>
          <span>{day.transport}</span>
        </div>
      </div>

      {/* Unified Airy Timeline Card (no nested boxes) */}
      <div className="card-editorial p-5 sm:p-6 space-y-4">
        <TimelineSection
          label="Morning"
          items={day.morning}
          accentColor={theme.accent}
          isFirst
        />
        <TimelineSection
          label="Afternoon"
          items={day.afternoon}
          accentColor={theme.accent}
        />
        <TimelineSection
          label="Evening"
          items={day.evening}
          accentColor={theme.accent}
        />
      </div>

      {/* Inline Planner Tip (always visible) */}
      <div className="rounded-[16px] bg-[#F3EFE8] border border-[#E7E1D8]/80 px-4 py-3.5 flex items-start gap-2.5 text-[13px] leading-relaxed text-[#57534E]">
        <span className="shrink-0 mt-0.5" aria-hidden="true">
          💡
        </span>
        <span>{day.tip}</span>
      </div>

      {/* Inline Optional Day Swap (Days 3, 12, 19) */}
      {hasSwap && (
        <div
          className="rounded-[16px] border px-4 py-3.5"
          style={{
            backgroundColor: theme.soft,
            borderColor: theme.border,
          }}
        >
          <div
            className="text-[11px] font-semibold uppercase tracking-[0.08em] mb-2"
            style={{ color: theme.text }}
          >
            ⇄ Alternative Day Option
          </div>
          {day.day === 3 && (
            <label className="flex items-start gap-2.5 text-[13.5px] cursor-pointer text-[#1C1917]">
              <input
                type="checkbox"
                className="mt-1 rounded accent-[#B85D43]"
                checked={swaps.bologna}
                onChange={e => onToggleBologna(e.target.checked)}
              />
              <span>
                Swap Tuscany for <strong>Uffizi + Bologna Food Trip</strong> (37m fast train)
              </span>
            </label>
          )}
          {day.day === 12 && (
            <label className="flex items-start gap-2.5 text-[13.5px] cursor-pointer text-[#1C1917]">
              <input
                type="checkbox"
                className="mt-1 rounded accent-[#B85D43]"
                checked={swaps.verona}
                onChange={e => onToggleVerona(e.target.checked)}
              />
              <span>
                Include <strong>3-hour Verona lunch &amp; Arena stopover</strong> en route
              </span>
            </label>
          )}
          {day.day === 19 && (
            <label className="flex items-start gap-2.5 text-[13.5px] cursor-pointer text-[#1C1917]">
              <input
                type="checkbox"
                className="mt-1 rounded accent-[#3D5A80]"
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

      {/* Bottom Prev / Next Day Stepper */}
      <div className="grid grid-cols-2 gap-3 pt-1">
        <button
          type="button"
          disabled={!prevDay}
          onClick={onPrevDay}
          className="rounded-[16px] bg-white border border-[#E7E1D8] px-4 py-3 text-left transition hover:border-[#C7BEB4] active:scale-[0.97] disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
        >
          <div className="text-[11px] font-medium text-[#8A817C]">
            ← Previous
          </div>
          <div className="text-[13px] font-semibold text-[#1C1917] truncate mt-0.5">
            {prevDay ? `D${prevDay.day} · ${prevDay.date}` : 'Start of trip'}
          </div>
        </button>

        <button
          type="button"
          disabled={!nextDay}
          onClick={onNextDay}
          className="rounded-[16px] bg-white border border-[#E7E1D8] px-4 py-3 text-right transition hover:border-[#C7BEB4] active:scale-[0.97] disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
        >
          <div className="text-[11px] font-medium text-[#8A817C]">Next →</div>
          <div className="text-[13px] font-semibold text-[#1C1917] truncate mt-0.5">
            {nextDay ? `D${nextDay.day} · ${nextDay.date}` : 'Fly home'}
          </div>
        </button>
      </div>
    </article>
  );
}
