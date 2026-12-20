import type { LatLngTuple } from '../types/itinerary';

export async function fetchRoadGeometry(latLngs: LatLngTuple[]): Promise<LatLngTuple[]> {
  const key = 'osrm_v1_' + latLngs.map(p => `${p[0].toFixed(3)},${p[1].toFixed(3)}`).join('|');
  try {
    const cached = localStorage.getItem(key);
    if (cached) return JSON.parse(cached) as LatLngTuple[];
  } catch {
    // Ignore cache read/parse errors and fetch fresh geometry.
  }
  const coords = latLngs.map(p => `${p[1]},${p[0]}`).join(';');
  const res = await fetch(
    `https://router.project-osrm.org/route/v1/driving/${coords}?overview=full&geometries=geojson`,
  );
  if (!res.ok) throw new Error('OSRM failed');
  const data = (await res.json()) as {
    routes?: Array<{ geometry: { coordinates: [number, number][] } }>;
  };
  if (!data.routes || !data.routes[0]) throw new Error('No route');
  const pts: LatLngTuple[] = data.routes[0].geometry.coordinates.map(c => [c[1], c[0]]);
  try {
    localStorage.setItem(key, JSON.stringify(pts));
  } catch {
    // Ignore cache write errors.
  }
  return pts;
}

export interface OsrmQueue {
  enqueue: (fn: () => Promise<void>) => void;
  cancel: () => void;
}

export function createOsrmQueue(delayMs = 140): OsrmQueue {
  const tasks: Array<() => Promise<void>> = [];
  let running = false;
  let cancelled = false;

  async function run(): Promise<void> {
    running = true;
    while (tasks.length > 0 && !cancelled) {
      const task = tasks.shift();
      if (!task) continue;
      try {
        await task();
      } catch {
        // Leave fallback straight-line polyline in place on OSRM errors.
      }
      if (!cancelled && tasks.length > 0) {
        await new Promise(resolve => setTimeout(resolve, delayMs));
      }
    }
    running = false;
  }

  return {
    enqueue(fn) {
      if (cancelled) return;
      tasks.push(fn);
      if (!running) void run();
    },
    cancel() {
      cancelled = true;
      tasks.length = 0;
    },
  };
}
