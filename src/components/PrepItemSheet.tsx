import { useEffect, useState } from 'react';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import { PACKING_CATEGORIES } from '../data/packing';
import type {
  ChecklistItem,
  PackingCategory,
  PackingItem,
  PackingOwner,
} from '../types/itinerary';

export type PackingOwnerChoice = PackingOwner | 'both';

export type PrepSheetState =
  | { kind: 'todo-add' }
  | { kind: 'todo-edit'; item: ChecklistItem }
  | { kind: 'packing-add'; defaultOwner: PackingOwner }
  | { kind: 'packing-edit'; item: PackingItem };

interface PrepItemSheetProps {
  sheet: PrepSheetState;
  onClose: () => void;
  onSaveTodo: (text: string, editId?: string) => void;
  onDeleteTodo: (id: string) => void;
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
}

const OWNER_OPTIONS: Array<{ id: PackingOwnerChoice; label: string }> = [
  { id: 'shared', label: 'Shared' },
  { id: 'bobo', label: 'Bobo' },
  { id: 'bubba', label: 'Bubba' },
  { id: 'both', label: 'Both' },
];

export function PrepItemSheet({
  sheet,
  onClose,
  onSaveTodo,
  onDeleteTodo,
  onSavePacking,
  onDeletePacking,
}: PrepItemSheetProps) {
  const isTodo = sheet.kind === 'todo-add' || sheet.kind === 'todo-edit';
  const isEdit = sheet.kind === 'todo-edit' || sheet.kind === 'packing-edit';

  const [name, setName] = useState(() => {
    if (sheet.kind === 'todo-edit') return sheet.item.text;
    if (sheet.kind === 'packing-edit') return sheet.item.name;
    return '';
  });

  const [note, setNote] = useState(() =>
    sheet.kind === 'packing-edit' ? (sheet.item.note ?? '') : '',
  );

  const [cat, setCat] = useState<PackingCategory>(() =>
    sheet.kind === 'packing-edit' ? sheet.item.cat : 'clothes',
  );

  const [owner, setOwner] = useState<PackingOwnerChoice>(() => {
    if (sheet.kind === 'packing-edit') return sheet.item.owner;
    if (sheet.kind === 'packing-add') return sheet.defaultOwner;
    return 'shared';
  });

  const [qty, setQty] = useState(() =>
    sheet.kind === 'packing-edit' ? sheet.item.qty : 1,
  );

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError(isTodo ? 'Enter a task description.' : 'Enter an item name.');
      return;
    }

    if (sheet.kind === 'todo-add') {
      onSaveTodo(trimmed);
    } else if (sheet.kind === 'todo-edit') {
      onSaveTodo(trimmed, sheet.item.id);
    } else if (sheet.kind === 'packing-add') {
      onSavePacking({
        name: trimmed,
        note: note.trim() || undefined,
        cat,
        owner,
        qty,
      });
    } else {
      onSavePacking(
        {
          name: trimmed,
          note: note.trim() || undefined,
          cat,
          owner: owner === 'both' ? sheet.item.owner : owner,
          qty,
        },
        sheet.item.id,
      );
    }
    onClose();
  }

  function handleDelete() {
    if (sheet.kind === 'todo-edit') {
      onDeleteTodo(sheet.item.id);
    } else if (sheet.kind === 'packing-edit') {
      onDeletePacking(sheet.item.id);
    }
    onClose();
  }

  const ownerChoices = isEdit
    ? OWNER_OPTIONS.filter(opt => opt.id !== 'both')
    : OWNER_OPTIONS;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1C1917]/40 backdrop-blur-[2px] anim-backdrop-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="prep-sheet-title"
    >
      <div
        className="w-full sm:max-w-md bg-[#FAF8F5] rounded-t-[24px] sm:rounded-[24px] border-t sm:border border-[#E7E1D8] shadow-2xl px-5 pt-4 pb-6 sm:p-6 pb-safe anim-sheet-up"
        onClick={e => e.stopPropagation()}
      >
        {/* Drag indicator (mobile) */}
        <div className="sm:hidden w-9 h-1 rounded-full bg-[#D6CFC5] mx-auto mb-3.5" />

        <div className="flex items-center justify-between gap-3 mb-4">
          <h3
            id="prep-sheet-title"
            className="font-serif-editorial text-[26px] leading-none text-[#1C1917]"
          >
            {isTodo
              ? isEdit
                ? 'Edit task'
                : 'New task'
              : isEdit
                ? 'Edit item'
                : 'New item'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#8A817C] hover:text-[#1C1917] hover:bg-[#EFEAE2] transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="prep-item-name"
              className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8A817C] mb-1.5"
            >
              {isTodo ? 'Task' : 'Item'}
            </label>
            <input
              id="prep-item-name"
              type="text"
              autoFocus
              value={name}
              onChange={e => {
                setName(e.target.value);
                if (error) setError(null);
              }}
              placeholder={
                isTodo
                  ? 'e.g. Confirm Zermatt luggage transfer'
                  : 'e.g. Linen button-down shirt'
              }
              className="w-full rounded-xl border border-[#E7E1D8] bg-white px-3.5 py-2.5 text-[14px] text-[#1C1917] placeholder:text-[#ABA39C] focus:outline-none focus:border-[#1C1917] transition"
            />
            {error && (
              <p className="text-xs text-[#9E3824] mt-1.5">{error}</p>
            )}
          </div>

          {!isTodo && (
            <>
              <div>
                <label
                  htmlFor="prep-item-note"
                  className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8A817C] mb-1.5"
                >
                  Note (optional)
                </label>
                <input
                  id="prep-item-note"
                  type="text"
                  value={note}
                  onChange={e => setNote(e.target.value)}
                  placeholder="e.g. For Cinque Terre swims or Rome churches"
                  className="w-full rounded-xl border border-[#E7E1D8] bg-white px-3.5 py-2.5 text-[13.5px] text-[#1C1917] placeholder:text-[#ABA39C] focus:outline-none focus:border-[#1C1917] transition"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="prep-item-cat"
                    className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8A817C] mb-1.5"
                  >
                    Category
                  </label>
                  <select
                    id="prep-item-cat"
                    value={cat}
                    onChange={e => setCat(e.target.value as PackingCategory)}
                    className="w-full rounded-xl border border-[#E7E1D8] bg-white px-3 py-2.5 text-[13.5px] font-medium text-[#1C1917] focus:outline-none focus:border-[#1C1917]"
                  >
                    {PACKING_CATEGORIES.map(c => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8A817C] mb-1.5">
                    Quantity
                  </span>
                  <div className="inline-flex items-center justify-between w-full rounded-xl border border-[#E7E1D8] bg-white px-2 py-1.5">
                    <button
                      type="button"
                      onClick={() => setQty(q => Math.max(1, q - 1))}
                      disabled={qty <= 1}
                      aria-label="Decrease quantity"
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-[#57534E] hover:bg-[#F3EFE8] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-[14px] font-semibold text-[#1C1917] tabular-nums">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty(q => Math.min(99, q + 1))}
                      aria-label="Increase quantity"
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-[#57534E] hover:bg-[#F3EFE8] cursor-pointer transition"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8A817C] mb-1.5">
                  List
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {ownerChoices.map(opt => {
                    const active = owner === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setOwner(opt.id)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                          active
                            ? 'bg-[#1C1917] text-white border-[#1C1917]'
                            : 'bg-white text-[#57534E] border-[#E7E1D8] hover:border-[#D6CFC5]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
                {owner === 'both' && !isEdit && (
                  <p className="text-[11.5px] text-[#8A817C] mt-1.5">
                    Adds an independent entry to both Bobo and Bubba.
                  </p>
                )}
              </div>
            </>
          )}

          <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#EFEAE2]">
            {isEdit ? (
              <button
                type="button"
                onClick={handleDelete}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9E3824] hover:opacity-80 transition cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Delete
              </button>
            ) : (
              <span />
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-full text-xs font-semibold text-[#57534E] border border-[#E7E1D8] bg-white hover:border-[#D6CFC5] transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-full text-xs font-semibold text-white bg-[#1C1917] hover:bg-[#2E2A27] transition cursor-pointer"
              >
                {isEdit ? 'Save' : 'Add'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
