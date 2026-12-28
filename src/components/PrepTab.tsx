import { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  ChevronRight,
  Plus,
  X,
} from 'lucide-react';
import { PACKING_CATEGORIES, PACKING_OWNER_META } from '../data/packing';
import type {
  ChecklistItem,
  PackingCategory,
  PackingItem,
  PackingOwner,
  PrepView,
} from '../types/itinerary';
import {
  PrepItemSheet,
  type PackingOwnerChoice,
  type PrepSheetState,
} from './PrepItemSheet';

interface PrepTabProps {
  view: PrepView;
  onChangeView: (view: PrepView) => void;
  todos: ChecklistItem[];
  packing: PackingItem[];
  storageError: boolean;
  onDismissStorageError: () => void;
  onToggleTodo: (id: string, done: boolean) => void;
  onSaveTodo: (text: string, editId?: string) => void;
  onDeleteTodo: (id: string) => void;
  onResetTodos: () => void;
  onTogglePacking: (id: string, packed: boolean) => void;
  onSavePacking: (
    payload: {
      name: string;
      note?: string;
      cat: PackingCategory;
      owner: PackingOwnerChoice;
      qty: number;
    },
    editId?: string,
  ) => void;
  onDeletePacking: (id: string) => void;
  onResetPackingOwner: (owner: PackingOwner) => void;
}

const PACKING_OWNERS: PackingOwner[] = ['shared', 'bobo', 'bubba'];
const TODO_ACCENT = '#3F6F58';

function calcPercent(done: number, total: number): number {
  return total > 0 ? Math.round((done / total) * 100) : 0;
}

const BOOK_BY_FORMAT = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
});

function formatBookBy(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return BOOK_BY_FORMAT.format(new Date(y, m - 1, d));
}

function isOverdue(iso: string): boolean {
  const [y, m, d] = iso.split('-').map(Number);
  const end = new Date(y, m - 1, d, 23, 59, 59);
  return end.getTime() < Date.now();
}

/** Dated items first by book-by date; undated (user-added) keep their order at the end. */
function sortByBookBy(items: ChecklistItem[]): ChecklistItem[] {
  return items
    .map((item, index) => ({ item, index }))
    .sort((a, b) => {
      const ad = a.item.bookBy ?? '9999';
      const bd = b.item.bookBy ?? '9999';
      return ad === bd ? a.index - b.index : ad < bd ? -1 : 1;
    })
    .map(entry => entry.item);
}

export function PrepTab({
  view,
  onChangeView,
  todos,
  packing,
  storageError,
  onDismissStorageError,
  onToggleTodo,
  onSaveTodo,
  onDeleteTodo,
  onResetTodos,
  onTogglePacking,
  onSavePacking,
  onDeletePacking,
  onResetPackingOwner,
}: PrepTabProps) {
  const [sheet, setSheet] = useState<PrepSheetState | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const todoDone = useMemo(
    () => todos.filter(item => item.done).length,
    [todos],
  );
  const sortedTodos = useMemo(() => sortByBookBy(todos), [todos]);

  const packingStats = useMemo(() => {
    const stats: Record<PackingOwner, { done: number; total: number }> = {
      shared: { done: 0, total: 0 },
      bobo: { done: 0, total: 0 },
      bubba: { done: 0, total: 0 },
    };
    for (const item of packing) {
      stats[item.owner].total += 1;
      if (item.packed) stats[item.owner].done += 1;
    }
    return stats;
  }, [packing]);

  function openView(next: PrepView) {
    setConfirmReset(false);
    onChangeView(next);
  }

  const storageBanner = storageError ? (
    <div
      role="alert"
      className="flex items-start justify-between gap-2.5 rounded-xl bg-[#FDF1EE] border border-[#EFCBC2] text-[#9E3824] px-3.5 py-2.5 text-xs leading-snug"
    >
      <div className="flex items-start gap-2">
        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
        <span>
          Could not save to browser storage. Your changes are kept for this
          session only.
        </span>
      </div>
      <button
        type="button"
        onClick={onDismissStorageError}
        aria-label="Dismiss storage warning"
        className="text-[#9E3824]/70 hover:text-[#9E3824] cursor-pointer shrink-0"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  ) : null;

  // ── Landing Menu (M2a: Borderless Print Index + 2px Hairline Progress Dividers) ──
  if (view === 'menu') {
    const todoPct = calcPercent(todoDone, todos.length);

    return (
      <section className="max-w-xl mx-auto px-5 pt-5 lg:px-0 lg:pt-2 space-y-8 anim-day-next">
        <div>
          <h2 className="font-serif-editorial text-[34px] leading-none text-[#1C1917]">
            Prep
          </h2>
          <p className="fact-row text-[13px] text-[#8A817C] mt-2">
            <span>11–30 Jul</span>
            <span>20 days</span>
          </p>
        </div>

        {storageBanner}

        {/* BEFORE DEPARTURE */}
        <div>
          <div className="text-[10.5px] font-bold uppercase tracking-[0.09em] text-[#8A817C] mb-1">
            Before Departure
          </div>

          <button
            type="button"
            onClick={() => openView('todo')}
            className="w-full relative py-4 flex items-center justify-between gap-3 text-left transition-opacity hover:opacity-75 cursor-pointer"
          >
            <div className="min-w-0">
              <div className="font-serif-editorial text-[26px] leading-tight text-[#1C1917]">
                To-Do
              </div>
              <div className="text-[12.5px] text-[#8A817C] mt-0.5">
                Bookings, passes &amp; documents
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="text-[13px] font-medium text-[#57534E] tabular-nums">
                {todoDone}/{todos.length}
              </span>
              <ChevronRight
                className="w-4 h-4 text-[#ABA39C]"
                aria-hidden="true"
              />
            </div>
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#E7E1D8] overflow-hidden"
            >
              <span
                className="block h-full rounded-full transition-all duration-300"
                style={{ width: `${todoPct}%`, backgroundColor: TODO_ACCENT }}
              />
            </span>
          </button>
        </div>

        {/* PACKING LISTS */}
        <div>
          <div className="text-[10.5px] font-bold uppercase tracking-[0.09em] text-[#8A817C] mb-1">
            Packing Lists
          </div>

          <div>
            {PACKING_OWNERS.map(owner => {
              const meta = PACKING_OWNER_META[owner];
              const { done, total } = packingStats[owner];
              const pct = calcPercent(done, total);
              return (
                <button
                  key={owner}
                  type="button"
                  onClick={() => openView(owner)}
                  className="w-full relative py-4 flex items-center justify-between gap-3 text-left transition-opacity hover:opacity-75 cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="font-serif-editorial text-[26px] leading-tight text-[#1C1917]">
                      {meta.title}
                    </div>
                    <div className="text-[12.5px] text-[#8A817C] mt-0.5">
                      {meta.subtitle}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="text-[13px] font-medium text-[#57534E] tabular-nums">
                      {done}/{total}
                    </span>
                    <ChevronRight
                      className="w-4 h-4 text-[#ABA39C]"
                      aria-hidden="true"
                    />
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#E7E1D8] overflow-hidden"
                  >
                    <span
                      className="block h-full rounded-full transition-all duration-300"
                      style={{ width: `${pct}%`, backgroundColor: meta.accent }}
                    />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  // ── Drilled-In To-Do List ──
  if (view === 'todo') {
    const todoPct = calcPercent(todoDone, todos.length);

    return (
      <section className="max-w-xl mx-auto px-5 pt-4 pb-20 lg:px-0 lg:pt-2 space-y-6 anim-day-next">
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => openView('menu')}
            className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#8A817C] hover:text-[#1C1917] transition cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Prep
          </button>

          <div className="flex items-baseline justify-between gap-3">
            <h2 className="font-serif-editorial text-[34px] leading-none text-[#1C1917]">
              To-Do
            </h2>
            <span className="text-[12.5px] text-[#8A817C] tabular-nums">
              {todoDone} of {todos.length} done
            </span>
          </div>

          <div className="h-[2px] w-full rounded-full bg-[#E7E1D8] overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{ width: `${todoPct}%`, backgroundColor: TODO_ACCENT }}
            />
          </div>
        </div>

        {storageBanner}

        {todos.length === 0 ? (
          <div className="py-12 px-4 text-center space-y-4">
            <div className="space-y-1">
              <p className="font-serif-editorial text-[24px] text-[#1C1917]">
                No tasks left
              </p>
              <p className="text-[13px] text-[#8A817C]">
                Add a new pre-departure task or restore the default list.
              </p>
            </div>
            <div className="flex items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => setSheet({ kind: 'todo-add' })}
                className="px-4 py-2 rounded-full text-xs font-semibold text-white bg-[#1C1917] hover:bg-[#2E2A27] transition cursor-pointer"
              >
                Add task
              </button>
              <button
                type="button"
                onClick={onResetTodos}
                className="px-4 py-2 rounded-full text-xs font-semibold text-[#57534E] border border-[#E7E1D8] bg-white hover:border-[#D6CFC5] transition cursor-pointer"
              >
                Restore defaults
              </button>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-[#F1ECE4]">
            {sortedTodos.map(item => (
              <div
                key={item.id}
                className="py-3 flex items-start gap-3"
              >
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={item.done}
                  aria-label={`Mark "${item.text}" as ${item.done ? 'not done' : 'done'}`}
                  onClick={() => onToggleTodo(item.id, !item.done)}
                  className="mt-0.5 w-[19px] h-[19px] rounded-full border-[1.5px] flex items-center justify-center shrink-0 transition cursor-pointer"
                  style={
                    item.done
                      ? {
                          backgroundColor: TODO_ACCENT,
                          borderColor: TODO_ACCENT,
                          color: '#FFFFFF',
                        }
                      : {
                          borderColor: '#CCC4B9',
                          backgroundColor: 'transparent',
                        }
                  }
                >
                  {item.done && <Check className="w-3 h-3" strokeWidth={2.8} />}
                </button>

                <button
                  type="button"
                  onClick={() => setSheet({ kind: 'todo-edit', item })}
                  className="flex-1 min-w-0 text-left cursor-pointer group"
                >
                  <span
                    className={`block text-[14px] leading-[1.4] break-words transition ${
                      item.done
                        ? 'line-through text-[#ABA39C]'
                        : 'text-[#1C1917] group-hover:text-[#57534E]'
                    }`}
                  >
                    {item.text}
                  </span>
                  {item.bookBy && (
                    <span
                      className={`block text-[12px] mt-0.5 tabular-nums ${
                        !item.done && isOverdue(item.bookBy)
                          ? 'text-[#9A6318]'
                          : 'text-[#8A817C]'
                      }`}
                    >
                      Book by {formatBookBy(item.bookBy)}
                    </span>
                  )}
                </button>
              </div>
            ))}
          </div>
        )}

        {todos.length > 0 && (
          <div className="pt-2 flex items-center justify-between text-xs text-[#8A817C]">
            <span>Tap any task to edit</span>
            {confirmReset ? (
              <span className="inline-flex items-center gap-2.5">
                <span className="text-[#57534E]">Reset defaults?</span>
                <button
                  type="button"
                  onClick={() => {
                    onResetTodos();
                    setConfirmReset(false);
                  }}
                  className="font-semibold text-[#9E3824] hover:underline cursor-pointer"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="hover:text-[#1C1917] cursor-pointer"
                >
                  Cancel
                </button>
              </span>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="hover:text-[#1C1917] transition cursor-pointer"
              >
                Reset defaults
              </button>
            )}
          </div>
        )}

        {/* Floating Circular + Button */}
        <button
          type="button"
          onClick={() => setSheet({ kind: 'todo-add' })}
          aria-label="Add task"
          className="fixed right-5 bottom-[76px] lg:right-8 lg:bottom-8 z-30 w-11 h-11 rounded-full bg-[#1C1917] text-white shadow-[0_6px_18px_rgba(28,25,23,0.22)] flex items-center justify-center hover:bg-[#2E2A27] active:scale-95 transition cursor-pointer"
        >
          <Plus className="w-5 h-5" strokeWidth={2.2} />
        </button>

        {sheet && (
          <PrepItemSheet
            sheet={sheet}
            onClose={() => setSheet(null)}
            onSaveTodo={onSaveTodo}
            onDeleteTodo={onDeleteTodo}
            onSavePacking={onSavePacking}
            onDeletePacking={onDeletePacking}
          />
        )}
      </section>
    );
  }

  // ── Drilled-In Packing List (Shared / Bobo / Bubba) ──
  const owner = view;
  const meta = PACKING_OWNER_META[owner];
  const ownerItems = packing.filter(item => item.owner === owner);
  const packedCount = ownerItems.filter(item => item.packed).length;
  const packedPct = calcPercent(packedCount, ownerItems.length);

  const groupedCategories = PACKING_CATEGORIES.map(cat => {
    const items = ownerItems.filter(item => item.cat === cat.id);
    return {
      ...cat,
      items,
      packed: items.filter(item => item.packed).length,
    };
  }).filter(group => group.items.length > 0);

  return (
    <section className="max-w-xl mx-auto px-5 pt-4 pb-20 lg:px-0 lg:pt-2 space-y-6 anim-day-next">
      <div className="space-y-3">
        <button
          type="button"
          onClick={() => openView('menu')}
          className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#8A817C] hover:text-[#1C1917] transition cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          Prep
        </button>

        <div className="flex items-baseline justify-between gap-3">
          <h2 className="font-serif-editorial text-[34px] leading-none text-[#1C1917]">
            {meta.title}
          </h2>
          <span className="text-[12.5px] text-[#8A817C] tabular-nums">
            {packedCount} of {ownerItems.length} packed
          </span>
        </div>

        <div className="h-[2px] w-full rounded-full bg-[#E7E1D8] overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{ width: `${packedPct}%`, backgroundColor: meta.accent }}
          />
        </div>
      </div>

      {storageBanner}

      {ownerItems.length === 0 ? (
        <div className="py-12 px-4 text-center space-y-4">
          <div className="space-y-1">
            <p className="font-serif-editorial text-[24px] text-[#1C1917]">
              {meta.title} list is empty
            </p>
            <p className="text-[13px] text-[#8A817C]">
              Add an item or restore the default {meta.title.toLowerCase()} kit.
            </p>
          </div>
          <div className="flex items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                setSheet({ kind: 'packing-add', defaultOwner: owner })
              }
              className="px-4 py-2 rounded-full text-xs font-semibold text-white bg-[#1C1917] hover:bg-[#2E2A27] transition cursor-pointer"
            >
              Add item
            </button>
            <button
              type="button"
              onClick={() => onResetPackingOwner(owner)}
              className="px-4 py-2 rounded-full text-xs font-semibold text-[#57534E] border border-[#E7E1D8] bg-white hover:border-[#D6CFC5] transition cursor-pointer"
            >
              Restore defaults
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-7">
          {groupedCategories.map(group => (
            <div key={group.id}>
              <div className="flex items-baseline justify-between gap-2 mb-1.5">
                <h3 className="text-[10.5px] font-bold uppercase tracking-[0.09em] text-[#8A817C]">
                  {group.label}
                </h3>
                <span className="text-[11px] font-medium text-[#ABA39C] tabular-nums">
                  {group.packed}/{group.items.length}
                </span>
              </div>

              <div className="divide-y divide-[#F1ECE4]">
                {group.items.map(item => (
                  <div
                    key={item.id}
                    className="py-2.5 flex items-start gap-3"
                  >
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={item.packed}
                      aria-label={`Mark "${item.name}" as ${item.packed ? 'unpacked' : 'packed'}`}
                      onClick={() => onTogglePacking(item.id, !item.packed)}
                      className="mt-0.5 w-[19px] h-[19px] rounded-full border-[1.5px] flex items-center justify-center shrink-0 transition cursor-pointer"
                      style={
                        item.packed
                          ? {
                              backgroundColor: meta.accent,
                              borderColor: meta.accent,
                              color: '#FFFFFF',
                            }
                          : {
                              borderColor: '#CCC4B9',
                              backgroundColor: 'transparent',
                            }
                      }
                    >
                      {item.packed && (
                        <Check className="w-3 h-3" strokeWidth={2.8} />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setSheet({ kind: 'packing-edit', item })}
                      className={`flex-1 min-w-0 text-left text-[14px] leading-[1.38] break-words cursor-pointer transition ${
                        item.packed
                          ? 'line-through text-[#ABA39C]'
                          : 'text-[#1C1917] hover:text-[#57534E]'
                      }`}
                    >
                      {item.name}
                    </button>

                    {item.qty > 1 && (
                      <span className="text-[12px] font-medium text-[#8A817C] tabular-nums pt-0.5 shrink-0">
                        ×{item.qty}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {ownerItems.length > 0 && (
        <div className="pt-2 flex items-center justify-between text-xs text-[#8A817C]">
          <span>Tap any item to edit</span>
          {confirmReset ? (
            <span className="inline-flex items-center gap-2.5">
              <span className="text-[#57534E]">Reset {meta.title}?</span>
              <button
                type="button"
                onClick={() => {
                  onResetPackingOwner(owner);
                  setConfirmReset(false);
                }}
                className="font-semibold text-[#9E3824] hover:underline cursor-pointer"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="hover:text-[#1C1917] cursor-pointer"
              >
                Cancel
              </button>
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="hover:text-[#1C1917] transition cursor-pointer"
            >
              Reset defaults
            </button>
          )}
        </div>
      )}

      {/* Floating Circular + Button */}
      <button
        type="button"
        onClick={() => setSheet({ kind: 'packing-add', defaultOwner: owner })}
        aria-label={`Add item to ${meta.title}`}
        className="fixed right-5 bottom-[76px] lg:right-8 lg:bottom-8 z-30 w-11 h-11 rounded-full bg-[#1C1917] text-white shadow-[0_6px_18px_rgba(28,25,23,0.22)] flex items-center justify-center hover:bg-[#2E2A27] active:scale-95 transition cursor-pointer"
      >
        <Plus className="w-5 h-5" strokeWidth={2.2} />
      </button>

      {sheet && (
        <PrepItemSheet
          sheet={sheet}
          onClose={() => setSheet(null)}
          onSaveTodo={onSaveTodo}
          onDeleteTodo={onDeleteTodo}
          onSavePacking={onSavePacking}
          onDeletePacking={onDeletePacking}
        />
      )}
    </section>
  );
}
