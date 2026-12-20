import type { PaxCount, TabId } from '../types/itinerary';

interface HeaderProps {
  activeTab: TabId;
  pax: PaxCount;
  totalSgd: number;
  onSelectTab: (tab: TabId) => void;
  onChangePax: (pax: PaxCount) => void;
}

const TABS: Array<{ id: TabId; label: string }> = [
  { id: 'route', label: 'Route' },
  { id: 'transport', label: 'Transport' },
  { id: 'budget', label: 'Budget' },
];

export function Header({
  activeTab,
  pax,
  totalSgd,
  onSelectTab,
  onChangePax,
}: HeaderProps) {
  const goal = pax === 2 ? 'S$10k' : 'S$5k';

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2.5">
            <h1 className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900">
              Italy × Switzerland
            </h1>
            <span className="text-[11px] sm:text-xs font-semibold px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200">
              11–31 Jul · 8 Bases
            </span>
          </div>
          <button
            type="button"
            onClick={() => onSelectTab('budget')}
            className="inline-flex items-center text-[11px] sm:text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100 transition shrink-0 cursor-pointer"
          >
            <span>
              Est. S${totalSgd.toLocaleString()} / {goal}
            </span>
          </button>
        </div>

        <div className="flex items-center justify-between lg:justify-end gap-2">
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-[11px] sm:text-xs font-semibold shrink-0">
            {([1, 2] as PaxCount[]).map(n => (
              <button
                key={n}
                type="button"
                onClick={() => onChangePax(n)}
                className={`px-2 sm:px-2.5 py-1 rounded-md transition cursor-pointer ${
                  pax === n
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {n}P
              </button>
            ))}
          </div>

          <nav className="flex-1 lg:flex-none inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs sm:text-sm font-semibold">
            {TABS.map(tab => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectTab(tab.id)}
                  className={`flex-1 lg:flex-none px-2.5 sm:px-3 py-1 rounded-md transition cursor-pointer ${
                    active
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
