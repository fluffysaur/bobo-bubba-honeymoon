import { PACKING_CATEGORIES, PACKING_DEFAULT } from '../data/packing';
import type { PackingCategory, PackingItem, PackingOwner } from '../types/itinerary';

export const PACKING_STORAGE_KEY = 'it_ch_packing_v1';

const VALID_OWNERS = new Set<PackingOwner>(['shared', 'bobo', 'bubba']);
const VALID_CATS = new Set<PackingCategory>(PACKING_CATEGORIES.map(c => c.id));

function cloneDefaultPacking(): PackingItem[] {
  return PACKING_DEFAULT.map(item => ({ ...item }));
}

export function loadPacking(): PackingItem[] {
  try {
    const saved = localStorage.getItem(PACKING_STORAGE_KEY);
    if (!saved) return cloneDefaultPacking();

    const parsed: unknown = JSON.parse(saved);
    if (!Array.isArray(parsed)) return cloneDefaultPacking();

    return parsed
      .filter(
        (item): item is PackingItem =>
          Boolean(item) &&
          typeof item.id === 'string' &&
          typeof item.name === 'string' &&
          VALID_OWNERS.has(item.owner) &&
          VALID_CATS.has(item.cat),
      )
      .map(item => ({
        id: item.id,
        name: item.name,
        note: typeof item.note === 'string' && item.note.trim() ? item.note.trim() : undefined,
        cat: item.cat,
        owner: item.owner,
        qty: Number.isFinite(item.qty) && item.qty >= 1 ? Math.round(item.qty) : 1,
        packed: Boolean(item.packed),
      }));
  } catch {
    return cloneDefaultPacking();
  }
}

export function savePacking(items: PackingItem[]): boolean {
  try {
    localStorage.setItem(PACKING_STORAGE_KEY, JSON.stringify(items));
    return true;
  } catch {
    return false;
  }
}

export function resetPacking(): PackingItem[] {
  return cloneDefaultPacking();
}
