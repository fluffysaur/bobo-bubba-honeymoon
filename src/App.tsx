import { useMemo, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { BudgetTab } from './components/BudgetTab';
import { Header } from './components/Header';
import { RouteTab } from './components/RouteTab';
import { TransportTab } from './components/TransportTab';
import { DAYS } from './data/days';
import { computeBudgetSgd, loadChecklist, saveChecklist } from './lib/budget';
import { getRegionTheme } from './lib/region';
import type {
  ChecklistItem,
  DaySelection,
  DiningTier,
  ExcursionOptions,
  HotelTier,
  PaxCount,
  SwapOptions,
  SwissPassStrategy,
  TabId,
} from './types/itinerary';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('plan');
  const [pax, setPax] = useState<PaxCount>(2);
  const [selection, setSelection] = useState<DaySelection>({
    day: 1,
    shouldFly: false,
    openPop: false,
  });
  const [swaps, setSwaps] = useState<SwapOptions>({
    bologna: false,
    verona: true,
    schilthorn: true,
  });
  const [excursions, setExcursions] = useState<ExcursionOptions>({
    gornergrat: true,
    schilthorn: true,
    jungfrau: false,
    lucerne: false,
  });
  const [hotelTier, setHotelTier] = useState<HotelTier>('hybrid');
  const [diningTier, setDiningTier] = useState<DiningTier>('supermarket');
  const [swissPass, setSwissPass] = useState<SwissPassStrategy>('halffare');
  const [checklist, setChecklist] = useState<ChecklistItem[]>(() =>
    loadChecklist(),
  );

  const currentDay = DAYS.find(d => d.day === selection.day) ?? DAYS[0];
  const regionTheme = getRegionTheme(currentDay.stopId);

  const budget = useMemo(
    () =>
      computeBudgetSgd({
        pax,
        hotelTier,
        diningTier,
        swissPass,
        schilthornSwap: swaps.schilthorn,
      }),
    [pax, hotelTier, diningTier, swissPass, swaps.schilthorn],
  );

  function handleToggleSchilthorn(checked: boolean) {
    setSwaps(prev => ({ ...prev, schilthorn: checked }));
    setExcursions(prev => ({
      ...prev,
      schilthorn: checked,
      jungfrau: !checked,
    }));
  }

  function handleToggleExcursion(
    key: keyof ExcursionOptions,
    checked: boolean,
  ) {
    setExcursions(prev => ({ ...prev, [key]: checked }));
  }

  function handleToggleChecklistItem(id: string, done: boolean) {
    setChecklist(prev => {
      const next = prev.map(item =>
        item.id === id ? { ...item, done } : item,
      );
      saveChecklist(next);
      return next;
    });
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1C1917]">
      <Header
        activeTab={activeTab}
        accentColor={regionTheme.accent}
        onSelectTab={setActiveTab}
      />

      <main
        className={`flex-1 w-full ${
          activeTab === 'map'
            ? 'lg:max-w-7xl lg:mx-auto lg:px-6 lg:py-5 pb-[60px] lg:pb-8'
            : 'max-w-7xl mx-auto lg:px-6 lg:py-5 pb-24 lg:pb-8'
        }`}
      >
        {/* Keep RouteTab mounted so the Leaflet map and OSRM polylines persist across tab switches. */}
        <RouteTab
          activeTab={activeTab}
          selection={selection}
          swaps={swaps}
          onSelectDay={setSelection}
          onSwitchToPlan={() => setActiveTab('plan')}
          onToggleBologna={checked =>
            setSwaps(prev => ({ ...prev, bologna: checked }))
          }
          onToggleVerona={checked =>
            setSwaps(prev => ({ ...prev, verona: checked }))
          }
          onToggleSchilthorn={handleToggleSchilthorn}
        />

        {activeTab === 'transit' && (
          <TransportTab
            pax={pax}
            excursions={excursions}
            onChangePax={setPax}
            onToggleExcursion={handleToggleExcursion}
          />
        )}

        {activeTab === 'prep' && (
          <BudgetTab
            pax={pax}
            hotelTier={hotelTier}
            diningTier={diningTier}
            swissPass={swissPass}
            budget={budget}
            checklist={checklist}
            onChangePax={setPax}
            onChangeHotelTier={setHotelTier}
            onChangeDiningTier={setDiningTier}
            onChangeSwissPass={setSwissPass}
            onToggleChecklistItem={handleToggleChecklistItem}
          />
        )}
      </main>

      <BottomNav
        activeTab={activeTab}
        accentColor={regionTheme.accent}
        onSelectTab={setActiveTab}
      />
    </div>
  );
}
