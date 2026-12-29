import { useMemo, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { BudgetTab } from './components/BudgetTab';
import { Header } from './components/Header';
import type { PackingOwnerChoice } from './components/PrepItemSheet';
import { PrepTab } from './components/PrepTab';
import { RouteTab } from './components/RouteTab';
import { TransportTab } from './components/TransportTab';
import { PACKING_DEFAULT } from './data/packing';
import {
  computeBudgetSgd,
  loadChecklist,
  resetChecklist,
  saveChecklist,
} from './lib/budget';
import { useItinerary } from './lib/itineraryData';
import { loadPacking, savePacking } from './lib/packing';
import { getRegionTheme } from './lib/region';
import type {
  ChecklistItem,
  DaySelection,
  DiningTier,
  ExcursionOptions,
  HotelTier,
  PackingCategory,
  PackingItem,
  PackingOwner,
  PrepView,
  SwapOptions,
  SwissPassStrategy,
  TabId,
} from './types/itinerary';

function createId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('plan');
  const [prepView, setPrepView] = useState<PrepView>('menu');
  const [selection, setSelection] = useState<DaySelection>({
    day: 1,
    shouldFly: false,
    openPop: false,
  });
  const [swaps, setSwaps] = useState<SwapOptions>({
    bologna: true,
    verona: false,
    gornergrat: false,
    schilthorn: true,
  });
  const [excursions, setExcursions] = useState<ExcursionOptions>({
    gornergrat: false,
    schilthorn: true,
    jungfrau: false,
    lucerne: false,
  });
  const [hotelTier, setHotelTier] = useState<HotelTier>('standard');
  const [diningTier, setDiningTier] = useState<DiningTier>('lean');
  const [swissPass, setSwissPass] = useState<SwissPassStrategy>('halffare');
  const [todos, setTodos] = useState<ChecklistItem[]>(() => loadChecklist());
  const [packing, setPacking] = useState<PackingItem[]>(() => loadPacking());
  const [storageError, setStorageError] = useState(false);

  const { days } = useItinerary();
  const currentDay = days.find(d => d.day === selection.day) ?? days[0];
  const regionTheme = getRegionTheme(currentDay.stopId);

  const budget = useMemo(
    () =>
      computeBudgetSgd({
        hotelTier,
        diningTier,
        swissPass,
        bolognaSwap: swaps.bologna,
        gornergrat: swaps.gornergrat,
        schilthornSwap: swaps.schilthorn,
      }),
    [
      hotelTier,
      diningTier,
      swissPass,
      swaps.bologna,
      swaps.gornergrat,
      swaps.schilthorn,
    ],
  );

  function handleSelectTab(tab: TabId) {
    if (tab === 'prep' && activeTab === 'prep') {
      setPrepView('menu');
      return;
    }
    setActiveTab(tab);
  }

  function handleToggleSchilthorn(checked: boolean) {
    setSwaps(prev => ({ ...prev, schilthorn: checked }));
    setExcursions(prev => ({
      ...prev,
      schilthorn: checked,
      jungfrau: !checked,
    }));
  }

  function handleToggleGornergrat(checked: boolean) {
    setSwaps(prev => ({ ...prev, gornergrat: checked }));
    setExcursions(prev => ({ ...prev, gornergrat: checked }));
  }

  function handleToggleExcursion(
    key: keyof ExcursionOptions,
    checked: boolean,
  ) {
    if (key === 'gornergrat') {
      handleToggleGornergrat(checked);
      return;
    }
    setExcursions(prev => ({ ...prev, [key]: checked }));
  }

  function persistTodos(updater: (prev: ChecklistItem[]) => ChecklistItem[]) {
    setTodos(prev => {
      const next = updater(prev);
      const ok = saveChecklist(next);
      if (!ok) setStorageError(true);
      return next;
    });
  }

  function persistPacking(updater: (prev: PackingItem[]) => PackingItem[]) {
    setPacking(prev => {
      const next = updater(prev);
      const ok = savePacking(next);
      if (!ok) setStorageError(true);
      return next;
    });
  }

  function handleToggleTodo(id: string, done: boolean) {
    persistTodos(prev =>
      prev.map(item => (item.id === id ? { ...item, done } : item)),
    );
  }

  function handleSaveTodo(text: string, editId?: string) {
    if (editId) {
      persistTodos(prev =>
        prev.map(item => (item.id === editId ? { ...item, text } : item)),
      );
    } else {
      persistTodos(prev => [
        ...prev,
        { id: createId('c'), text, done: false },
      ]);
    }
  }

  function handleDeleteTodo(id: string) {
    persistTodos(prev => prev.filter(item => item.id !== id));
  }

  function handleResetTodos() {
    persistTodos(() => resetChecklist());
  }

  function handleTogglePacking(id: string, packed: boolean) {
    persistPacking(prev =>
      prev.map(item => (item.id === id ? { ...item, packed } : item)),
    );
  }

  function handleSavePacking(
    payload: {
      name: string;
      note?: string;
      cat: PackingCategory;
      owner: PackingOwnerChoice;
      qty: number;
    },
    editId?: string,
  ) {
    if (editId) {
      const targetOwner: PackingOwner =
        payload.owner === 'both' ? 'shared' : payload.owner;
      persistPacking(prev =>
        prev.map(item =>
          item.id === editId
            ? {
                ...item,
                name: payload.name,
                note: payload.note,
                cat: payload.cat,
                owner: targetOwner,
                qty: payload.qty,
              }
            : item,
        ),
      );
      return;
    }

    if (payload.owner === 'both') {
      persistPacking(prev => [
        ...prev,
        {
          id: createId('pbo'),
          name: payload.name,
          note: payload.note,
          cat: payload.cat,
          owner: 'bobo',
          qty: payload.qty,
          packed: false,
        },
        {
          id: createId('pbu'),
          name: payload.name,
          note: payload.note,
          cat: payload.cat,
          owner: 'bubba',
          qty: payload.qty,
          packed: false,
        },
      ]);
      return;
    }

    const owner: PackingOwner = payload.owner;
    persistPacking(prev => [
      ...prev,
      {
        id: createId('p'),
        name: payload.name,
        note: payload.note,
        cat: payload.cat,
        owner,
        qty: payload.qty,
        packed: false,
      },
    ]);
  }

  function handleDeletePacking(id: string) {
    persistPacking(prev => prev.filter(item => item.id !== id));
  }

  function handleResetPackingOwner(owner: PackingOwner) {
    const defaultsForOwner = PACKING_DEFAULT.filter(
      item => item.owner === owner,
    ).map(item => ({ ...item }));
    persistPacking(prev => [
      ...prev.filter(item => item.owner !== owner),
      ...defaultsForOwner,
    ]);
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1C1917]">
      <Header
        activeTab={activeTab}
        accentColor={regionTheme.accent}
        onSelectTab={handleSelectTab}
      />

      <main className="flex-1 w-full max-w-[1400px] mx-auto lg:px-6 lg:py-6 pb-24 lg:pb-10 overflow-x-clip">
        {/* Keep RouteTab mounted so the Leaflet map and OSRM polylines persist across tab switches. */}
        <RouteTab
          activeTab={activeTab}
          selection={selection}
          swaps={swaps}
          onSelectDay={setSelection}
          onToggleBologna={checked =>
            setSwaps(prev => ({ ...prev, bologna: checked }))
          }
          onToggleVerona={checked =>
            setSwaps(prev => ({ ...prev, verona: checked }))
          }
          onToggleGornergrat={handleToggleGornergrat}
          onToggleSchilthorn={handleToggleSchilthorn}
        />

        {activeTab === 'transit' && (
          <TransportTab
            excursions={excursions}
            onToggleExcursion={handleToggleExcursion}
          />
        )}

        {activeTab === 'budget' && (
          <BudgetTab
            hotelTier={hotelTier}
            diningTier={diningTier}
            swissPass={swissPass}
            budget={budget}
            onChangeHotelTier={setHotelTier}
            onChangeDiningTier={setDiningTier}
            onChangeSwissPass={setSwissPass}
          />
        )}

        {activeTab === 'prep' && (
          <PrepTab
            view={prepView}
            onChangeView={setPrepView}
            todos={todos}
            packing={packing}
            storageError={storageError}
            onDismissStorageError={() => setStorageError(false)}
            onToggleTodo={handleToggleTodo}
            onSaveTodo={handleSaveTodo}
            onDeleteTodo={handleDeleteTodo}
            onResetTodos={handleResetTodos}
            onTogglePacking={handleTogglePacking}
            onSavePacking={handleSavePacking}
            onDeletePacking={handleDeletePacking}
            onResetPackingOwner={handleResetPackingOwner}
          />
        )}
      </main>

      <BottomNav
        activeTab={activeTab}
        accentColor={regionTheme.accent}
        onSelectTab={handleSelectTab}
      />
    </div>
  );
}
