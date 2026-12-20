import { gmapsUrl } from '../lib/itinerary';
import type { DayPlan, Stop, SwapOptions } from '../types/itinerary';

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
  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
      <div className="relative h-40 sm:h-48 w-full bg-slate-200 overflow-hidden">
        <img
          src={activeStop.img}
          alt={activeStop.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/85 via-slate-900/25 to-transparent" />
        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          <button
            type="button"
            disabled={day.day === 1}
            onClick={onPrevDay}
            className="px-2.5 py-1 rounded-lg bg-white/90 text-xs font-bold text-slate-900 hover:bg-white disabled:opacity-40 shadow cursor-pointer disabled:cursor-default"
          >
            ← Prev
          </button>
          <button
            type="button"
            disabled={day.day === 21}
            onClick={onNextDay}
            className="px-2.5 py-1 rounded-lg bg-white/90 text-xs font-bold text-slate-900 hover:bg-white disabled:opacity-40 shadow cursor-pointer disabled:cursor-default"
          >
            Next →
          </button>
        </div>
        <div className="absolute bottom-3 left-4 right-4 text-white">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white/20 backdrop-blur-sm">
              Day {day.day} · {day.date}
            </span>
            {day.isMove && (
              <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-amber-400 text-slate-900">
                🧳 Move Base
              </span>
            )}
          </div>
          <h2 className="text-base sm:text-lg font-extrabold leading-snug mt-1">
            {day.title}
          </h2>
        </div>
      </div>

      <div className="p-4 sm:p-5">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 text-xs font-medium text-slate-700">
          <span>🚆</span>
          <span>{day.transport}</span>
        </div>

        {day.day === 3 && (
          <label className="mt-3 flex items-center gap-2 p-2.5 rounded-xl bg-rose-50/70 border border-rose-200 text-xs cursor-pointer">
            <input
              type="checkbox"
              className="rounded text-rose-600"
              checked={swaps.bologna}
              onChange={e => onToggleBologna(e.target.checked)}
            />
            <span className="font-semibold text-rose-900">
              Swap Tuscany for Uffizi + Bologna Food Trip (37m fast train)
            </span>
          </label>
        )}

        {day.day === 12 && (
          <label className="mt-3 flex items-center gap-2 p-2.5 rounded-xl bg-amber-50/80 border border-amber-200 text-xs cursor-pointer">
            <input
              type="checkbox"
              className="rounded text-amber-600"
              checked={swaps.verona}
              onChange={e => onToggleVerona(e.target.checked)}
            />
            <span className="font-semibold text-amber-900">
              Include 3-hour Verona lunch &amp; Arena stopover en route
            </span>
          </label>
        )}

        {day.day === 19 && (
          <label className="mt-3 flex items-center gap-2 p-2.5 rounded-xl bg-blue-50/70 border border-blue-200 text-xs cursor-pointer">
            <input
              type="checkbox"
              className="rounded text-blue-600"
              checked={swaps.schilthorn}
              onChange={e => onToggleSchilthorn(e.target.checked)}
            />
            <span className="font-semibold text-blue-900">
              Choose Schilthorn over Jungfraujoch (saves ~S$225 for 2)
            </span>
          </label>
        )}

        <div className="mt-3.5 space-y-2.5 text-sm">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Morning
            </div>
            <p className="text-slate-700 mt-0.5">{day.morning}</p>
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Afternoon
            </div>
            <p className="text-slate-700 mt-0.5">{day.afternoon}</p>
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Evening
            </div>
            <p className="text-slate-700 mt-0.5">{day.evening}</p>
          </div>
        </div>

        {day.places.length > 0 && (
          <div className="mt-3.5 pt-3 border-t border-slate-100">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
              Google Maps Pins
            </div>
            <div className="flex flex-wrap gap-1.5">
              {day.places.map(place => (
                <a
                  key={place}
                  href={gmapsUrl(place)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 border border-blue-100 text-xs font-medium hover:bg-blue-100 transition"
                >
                  <span>📍</span>
                  <span>{place.split(',')[0]}</span>
                  <span className="text-[10px]">↗</span>
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="mt-3.5 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
          <span className="font-bold">Planner Tip:</span> {day.tip}
        </div>
      </div>
    </div>
  );
}
