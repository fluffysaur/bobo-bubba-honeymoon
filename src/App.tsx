import { useMemo, useState } from 'react';
import { BudgetTab } from './components/BudgetTab';
import { Header } from './components/Header';
import { RouteTab } from './components/RouteTab';
import { TransportTab } from './components/TransportTab';
import { computeBudgetSgd, loadChecklist, saveChecklist } from './lib/budget';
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
  const [activeTab, setActiveTab] = useState<TabId>('route');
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
    lucerne: true,
  });
  const [hotelTier, setHotelTier] = useState<HotelTier>('hybrid');
  const [diningTier, setDiningTier] = useState<DiningTier>('supermarket');
  const [swissPass, setSwissPass] = useState<SwissPassStrategy>('halffare');
  const [checklist, setChecklist] = useState<ChecklistItem[]>(() =>
    loadChecklist(),
  );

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
    <>
      <Header
        activeTab={activeTab}
        pax={pax}
        totalSgd={budget.total}
        onSelectTab={setActiveTab}
        onChangePax={setPax}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-3.5 sm:py-4">
        {/* Keep RouteTab mounted so the Leaflet map and OSRM polylines persist across tab switches. */}
        <RouteTab
          isActive={activeTab === 'route'}
          selection={selection}
          swaps={swaps}
          onSelectDay={setSelection}
          onToggleBologna={checked =>
            setSwaps(prev => ({ ...prev, bologna: checked }))
          }
          onToggleVerona={checked =>
            setSwaps(prev => ({ ...prev, verona: checked }))
          }
          onToggleSchilthorn={handleToggleSchilthorn}
        />

        {activeTab === 'transport' && (
          <TransportTab
            pax={pax}
            excursions={excursions}
            onToggleExcursion={handleToggleExcursion}
          />
        )}

        {activeTab === 'budget' && (
          <BudgetTab
            pax={pax}
            hotelTier={hotelTier}
            diningTier={diningTier}
            swissPass={swissPass}
            budget={budget}
            checklist={checklist}
            onChangeHotelTier={setHotelTier}
            onChangeDiningTier={setDiningTier}
            onChangeSwissPass={setSwissPass}
            onToggleChecklistItem={handleToggleChecklistItem}
          />
        )}
      </main>
    </>
  );
}
