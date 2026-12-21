import type { TabId } from '../types/itinerary';

interface BottomNavProps {
  activeTab: TabId;
  accentColor: string;
  onSelectTab: (tab: TabId) => void;
}

const MOBILE_TABS: Array<{ id: TabId; label: string }> = [
  { id: 'plan', label: 'Plan' },
  { id: 'map', label: 'Map' },
  { id: 'transit', label: 'Transit' },
  { id: 'prep', label: 'Prep' },
];

function TabIcon({ id, active }: { id: TabId; active: boolean }) {
  const strokeWidth = active ? 2.1 : 1.7;
  switch (id) {
    case 'plan':
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="17" rx="3" />
          <path d="M8 2v4M16 2v4M3 10h18" />
        </svg>
      );
    case 'map':
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 18l-6 3V6l6-3 6 3 6-3v15l-6 3-6-3z" />
          <path d="M9 3v15M15 6v15" />
        </svg>
      );
    case 'transit':
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
          <rect x="5" y="3" width="14" height="14" rx="3" />
          <path d="M5 11h14M9 17l-2 4M15 17l2 4M9 14h.01M15 14h.01" />
        </svg>
      );
    case 'prep':
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      );
  }
}

export function BottomNav({
  activeTab,
  accentColor,
  onSelectTab,
}: BottomNavProps) {
  return (
    <nav
      aria-label="Primary navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-t border-[#E7E1D8] pb-safe"
    >
      <div className="grid grid-cols-4 h-[60px] max-w-md mx-auto px-2">
        {MOBILE_TABS.map(tab => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className={`flex flex-col items-center justify-center gap-0.5 transition cursor-pointer ${
                active ? 'font-semibold' : 'text-[#8A817C] hover:text-[#57534E]'
              }`}
              style={active ? { color: accentColor } : undefined}
            >
              <TabIcon id={tab.id} active={active} />
              <span className="text-[11px] leading-none">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
