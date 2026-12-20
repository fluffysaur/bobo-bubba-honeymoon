import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { DAYS } from '../data/days';
import { DAY_TRIPS, ROUTE_SEGMENTS, STOPS } from '../data/stops';
import { gmapsUrl } from '../lib/itinerary';
import { createOsrmQueue, fetchRoadGeometry } from '../lib/osrm';
import type { DaySelection, LatLngTuple, RouteSegment } from '../types/itinerary';

interface RouteMapProps {
  selection: DaySelection;
  isVisible: boolean;
  onSelectDay: (selection: DaySelection) => void;
}

interface SegmentEntry {
  line: L.Polyline;
  pts: LatLngTuple[];
  seg: RouteSegment;
}

function getSegmentPoints(seg: RouteSegment): LatLngTuple[] {
  const fromStop = STOPS.find(s => s.id === seg.from);
  const toStop = STOPS.find(s => s.id === seg.to);
  if (!fromStop || !toStop) return [];
  return [[fromStop.lat, fromStop.lng], ...(seg.via || []), [toStop.lat, toStop.lng]];
}

export function RouteMap({ selection, isVisible, onSelectDay }: RouteMapProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersByIdRef = useRef<Record<string, L.Marker>>({});
  const segmentLinesRef = useRef<Record<string, SegmentEntry>>({});
  const dayTripLayerRef = useRef<L.LayerGroup | null>(null);
  const highlightLineRef = useRef<L.Polyline | null>(null);
  const onSelectDayRef = useRef(onSelectDay);
  const [showDayTrips, setShowDayTrips] = useState(true);

  useEffect(() => {
    onSelectDayRef.current = onSelectDay;
  }, [onSelectDay]);

  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container) return;

    const map = L.map(container, { scrollWheelZoom: false }).setView([45.3, 10.2], 6);
    mapRef.current = map;

    const osrmQueue = createOsrmQueue(140);
    let disposed = false;

    L.tileLayer(
      'https://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
      {
        attribution: 'Tiles &copy; Esri',
        maxZoom: 17,
      },
    ).addTo(map);

    const segmentLines: Record<string, SegmentEntry> = {};
    ROUTE_SEGMENTS.forEach(seg => {
      const pts = getSegmentPoints(seg);
      if (pts.length < 2) return;
      const line = L.polyline(pts, {
        color: seg.color,
        weight: 3.5,
        opacity: 0.85,
        dashArray: seg.mode === 'car' ? '6, 5' : undefined,
      }).addTo(map);
      line.bindTooltip(seg.label, { sticky: true });
      const key = `${seg.to}_${seg.from}`;
      segmentLines[key] = { line, pts, seg };

      if (seg.roadAlign) {
        osrmQueue.enqueue(async () => {
          if (seg.stopRoadAt === -1) {
            const roadPart = await fetchRoadGeometry(pts.slice(0, -1));
            if (disposed) return;
            const fullPts = [...roadPart, pts[pts.length - 1]];
            line.setLatLngs(fullPts);
            segmentLines[key].pts = fullPts;
          } else if (typeof seg.startRoadAt === 'number') {
            const prefix = pts.slice(0, seg.startRoadAt);
            const roadPart = await fetchRoadGeometry(pts.slice(seg.startRoadAt));
            if (disposed) return;
            const fullPts = [...prefix, ...roadPart];
            line.setLatLngs(fullPts);
            segmentLines[key].pts = fullPts;
          } else {
            const roadPts = await fetchRoadGeometry(pts);
            if (disposed) return;
            line.setLatLngs(roadPts);
            segmentLines[key].pts = roadPts;
          }
        });
      }
    });
    segmentLinesRef.current = segmentLines;

    const dayTripLayer = L.layerGroup().addTo(map);
    DAY_TRIPS.forEach(dt => {
      const base = STOPS.find(s => s.id === dt.baseId);
      if (base) {
        const branch = L.polyline(
          [
            [base.lat, base.lng],
            [dt.lat, dt.lng],
          ],
          {
            color: '#f59e0b',
            weight: 2.2,
            opacity: 0.85,
            dashArray: '4, 4',
          },
        ).addTo(dayTripLayer);
        if (dt.isRoad) {
          osrmQueue.enqueue(async () => {
            const rPts = await fetchRoadGeometry([
              [base.lat, base.lng],
              [dt.lat, dt.lng],
            ]);
            if (disposed) return;
            branch.setLatLngs(rPts);
          });
        }
      }
      const dtIcon = L.divIcon({
        className: '',
        html: `<div style="width:14px;height:14px;border-radius:9999px;background:#f59e0b;border:2px solid #fff;box-shadow:0 2px 6px rgba(15,23,42,0.35);"></div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7],
      });
      const marker = L.marker([dt.lat, dt.lng], { icon: dtIcon }).addTo(dayTripLayer);
      marker.bindPopup(`
        <div style="min-width:160px;">
          <div style="font-weight:700;font-size:13px;color:#0f172a;">★ ${dt.name}</div>
          <div style="font-size:11px;color:#475569;margin-top:2px;">${dt.note}</div>
          <a href="${gmapsUrl(dt.name)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-top:5px;font-size:11px;font-weight:700;color:#2563eb;text-decoration:none;">📍 Open in Google Maps ↗</a>
        </div>
      `);
      marker.on('click', () => {
        onSelectDayRef.current({ day: dt.day, shouldFly: false, openPop: false });
      });
    });
    dayTripLayerRef.current = dayTripLayer;

    const markersById: Record<string, L.Marker> = {};
    STOPS.forEach(stop => {
      const icon = L.divIcon({
        className: '',
        html: `<div id="marker-${stop.id}" class="custom-marker" style="background-color:${stop.color};">${stop.num}</div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      });
      const marker = L.marker([stop.lat, stop.lng], { icon }).addTo(map);
      marker.bindPopup(`
        <div style="min-width:175px;">
          <div style="font-weight:700;font-size:14px;color:#0f172a;">${stop.num}. ${stop.name}</div>
          <div style="font-size:12px;color:#475569;margin-top:2px;">${stop.dates} · ${stop.nights > 0 ? `${stop.nights} nights` : 'Transit/Flight'}</div>
          <div style="font-size:11px;color:#64748b;margin-top:3px;">${stop.tag}</div>
          <a href="${gmapsUrl(stop.mapQ)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-top:6px;font-size:11px;font-weight:700;color:#2563eb;text-decoration:none;">📍 Open in Google Maps ↗</a>
        </div>
      `);
      marker.on('click', () => {
        const matchingDay = DAYS.find(d => d.stopId === stop.id);
        if (matchingDay) {
          onSelectDayRef.current({
            day: matchingDay.day,
            shouldFly: false,
            openPop: true,
          });
        }
      });
      markersById[stop.id] = marker;
    });
    markersByIdRef.current = markersById;

    const bounds = L.latLngBounds(STOPS.map(s => [s.lat, s.lng] as LatLngTuple));
    map.fitBounds(bounds, { padding: [36, 36] });

    return () => {
      disposed = true;
      osrmQueue.cancel();
      highlightLineRef.current = null;
      dayTripLayerRef.current = null;
      markersByIdRef.current = {};
      segmentLinesRef.current = {};
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const layer = dayTripLayerRef.current;
    if (!map || !layer) return;
    if (showDayTrips) {
      if (!map.hasLayer(layer)) map.addLayer(layer);
    } else if (map.hasLayer(layer)) {
      map.removeLayer(layer);
    }
  }, [showDayTrips]);

  useEffect(() => {
    if (!isVisible) return;
    const timer = window.setTimeout(() => {
      mapRef.current?.invalidateSize();
    }, 60);
    return () => window.clearTimeout(timer);
  }, [isVisible]);

  useEffect(() => {
    const map = mapRef.current;
    const container = mapContainerRef.current;
    if (!map || !container) return;

    const dayObj = DAYS.find(d => d.day === selection.day);
    if (!dayObj) return;
    const stop = STOPS.find(s => s.id === dayObj.stopId);
    if (!stop) return;

    container.querySelectorAll('.custom-marker').forEach(el => {
      el.classList.remove('active-marker');
    });
    const activeEl = container.querySelector(`#marker-${stop.id}`);
    if (activeEl) activeEl.classList.add('active-marker');

    if (highlightLineRef.current) {
      map.removeLayer(highlightLineRef.current);
      highlightLineRef.current = null;
    }
    if (dayObj.legTo) {
      const seg = ROUTE_SEGMENTS.find(r => r.to === dayObj.legTo);
      if (seg) {
        const entry = segmentLinesRef.current[`${seg.to}_${seg.from}`];
        const pts = entry ? entry.pts : getSegmentPoints(seg);
        if (pts.length >= 2) {
          highlightLineRef.current = L.polyline(pts, {
            color: '#0f172a',
            weight: 6,
            opacity: 0.45,
          }).addTo(map);
        }
      }
    }

    if (selection.shouldFly) {
      map.flyTo([stop.lat, stop.lng], 8, { duration: 0.65 });
    }
    if (selection.openPop && markersByIdRef.current[stop.id]) {
      markersByIdRef.current[stop.id].openPopup();
    }
  }, [selection]);

  function handleFitFullRoute() {
    const map = mapRef.current;
    if (!map) return;
    const bounds = L.latLngBounds(STOPS.map(s => [s.lat, s.lng] as LatLngTuple));
    map.fitBounds(bounds, { padding: [36, 36] });
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-2.5 sm:p-3 shadow-sm">
      <div className="relative">
        <div
          ref={mapContainerRef}
          id="map"
          className="w-full h-[250px] sm:h-[320px] lg:h-[500px] bg-slate-100"
        />
        <button
          type="button"
          onClick={handleFitFullRoute}
          className="absolute top-2.5 right-2.5 z-[400] px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white/95 backdrop-blur border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm cursor-pointer"
        >
          Reset Route
        </button>
      </div>
      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs text-slate-600 px-1">
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <span className="inline-flex items-center gap-1">
            <span className="w-2.5 h-1 rounded bg-rose-600 inline-block" />
            IT Rail
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2.5 h-1 rounded bg-emerald-600 inline-block" />
            6D Car (Roads)
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2.5 h-1 rounded bg-blue-600 inline-block" />
            CH Rail
          </span>
          <label className="inline-flex items-center gap-1 cursor-pointer font-semibold text-amber-700">
            <input
              type="checkbox"
              className="rounded text-amber-500"
              checked={showDayTrips}
              onChange={e => setShowDayTrips(e.target.checked)}
            />
            <span>Day Trips &amp; Stops</span>
          </label>
        </div>
        <span className="text-slate-400">Tap pin for Google Maps &amp; day</span>
      </div>
    </div>
  );
}
