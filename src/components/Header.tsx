import type { TabId } from '../types/itinerary';

interface HeaderProps {
  activeTab: TabId;
  accentColor: string;
  onSelectTab: (tab: TabId) => void;
}

const DESKTOP_TABS: Array<{ id: TabId; label: string }> = [
  { id: 'plan', label: 'Plan & Map' },
  { id: 'transit', label: 'Transit' },
  { id: 'prep', label: 'Prep' },
];

export function Header({
  activeTab,
  accentColor,
  onSelectTab,
}: HeaderProps) {
  return (
    <header className="hidden lg:block sticky top-0 z-30 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E7E1D8]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-baseline gap-3">
          <h1 className="font-serif-editorial text-[26px] leading-none tracking-tight text-[#1C1917]">
            Italy × Switzerland
          </h1>
          <span className="text-xs font-medium text-[#8A817C]">
            11–31 Jul · 21 Days
          </span>
        </div>

        <nav className="inline-flex items-center rounded-full bg-[#F3EFE8] p-1 border border-[#E7E1D8]/80">
          {DESKTOP_TABS.map(tab => {
            const isActive =
              tab.id === 'plan'
                ? activeTab === 'plan' || activeTab === 'map'
                : activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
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
      </div>
    </header>
  );
}
