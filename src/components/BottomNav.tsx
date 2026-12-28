import { CalendarDays, ListChecks, TrainFront, Wallet } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { TabId } from '../types/itinerary';

interface BottomNavProps {
  activeTab: TabId;
  accentColor: string;
  onSelectTab: (tab: TabId) => void;
}

const MOBILE_TABS: Array<{ id: TabId; label: string; Icon: LucideIcon }> = [
  { id: 'plan', label: 'Trip', Icon: CalendarDays },
  { id: 'transit', label: 'Transit', Icon: TrainFront },
  { id: 'budget', label: 'Budget', Icon: Wallet },
  { id: 'prep', label: 'Prep', Icon: ListChecks },
];

export function BottomNav({
  activeTab,
  accentColor,
  onSelectTab,
}: BottomNavProps) {
  return (
    <nav
      aria-label="Primary navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-t border-[#E7E1D8] pb-safe transform-gpu"
    >
      <div className="grid grid-cols-4 h-[60px] max-w-md mx-auto px-2">
        {MOBILE_TABS.map(tab => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className={`flex flex-col items-center justify-center gap-0.5 transition active:scale-95 cursor-pointer ${
                active ? 'font-semibold' : 'text-[#8A817C] hover:text-[#57534E]'
              }`}
              style={active ? { color: accentColor } : undefined}
            >
              <tab.Icon aria-hidden="true" className="w-5 h-5" strokeWidth={active ? 2.1 : 1.7} />
              <span className="text-[11px] leading-none">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
