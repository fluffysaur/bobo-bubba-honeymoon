import { ArrowUpRight } from 'lucide-react';
import { WANDERLOG_URL } from '../data/links';
import type { TabId } from '../types/itinerary';

interface HeaderProps {
  activeTab: TabId;
  accentColor: string;
  onSelectTab: (tab: TabId) => void;
}

const DESKTOP_TABS: Array<{ id: TabId; label: string }> = [
  { id: 'plan', label: 'Trip' },
  { id: 'transit', label: 'Transit' },
  { id: 'budget', label: 'Budget' },
  { id: 'prep', label: 'Prep' },
];

export function Header({
  activeTab,
  accentColor,
  onSelectTab,
}: HeaderProps) {
  return (
    <header className="hidden lg:block sticky top-0 z-30 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E7E1D8]">
      <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-baseline gap-3">
          <h1 className="font-serif-editorial text-[26px] leading-none tracking-tight text-[#1C1917]">
            Italy × Switzerland
          </h1>
          <span className="fact-row text-xs font-medium text-[#8A817C]">
            <span>11–30 Jul</span>
            <span>20 days</span>
            <span>19 nights</span>
          </span>
        </div>

        <div className="flex items-center gap-3">
          <nav
            aria-label="Primary navigation"
            className="inline-flex items-center rounded-full bg-[#F3EFE8] p-1 border border-[#E7E1D8]/80"
          >
            {DESKTOP_TABS.map(tab => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectTab(tab.id)}
                  className={`px-5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                  style={isActive ? { color: accentColor } : undefined}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
          <a
            href={WANDERLOG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs font-semibold border border-[#E7E1D8] text-[#57534E] hover:text-[#1C1917] hover:bg-white transition"
          >
            <span>Wanderlog</span>
            <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
}
