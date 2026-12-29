import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { DAY_TRIPS, ROUTE_SEGMENTS } from '../data/stops';
import { useItinerary } from '../lib/itineraryData';
import { formatNights, gmapsUrl } from '../lib/itinerary';
import { createOsrmQueue, fetchRoadGeometry } from '../lib/osrm';
import { getRegionTheme } from '../lib/region';
import type {
  DayPlan,
  DaySelection,
  LatLngTuple,
  RouteSegment,
  Stop,
} from '../types/itinerary';

interface RouteMapProps {
  selection: DaySelection;
  activeStop: Stop;
  currentDay: DayPlan;
  isVisible: boolean;
  /** Centre on the selected day's stop each time the map is shown. */
  focusStopOnShow: boolean;
  onSelectDay: (selection: DaySelection) => void;
  onSwitchToPlan: () => void;
}

interface SegmentEntry {
  line: L.Polyline;
  pts: LatLngTuple[];
  seg: RouteSegment;
}

function getSegmentPoints(seg: RouteSegment, STOPS: Stop[]): LatLngTuple[] {
  const fromStop = STOPS.find(s => s.id === seg.from);
  const toStop = STOPS.find(s => s.id === seg.to);
  if (!fromStop || !toStop) return [];
  return [[fromStop.lat, fromStop.lng], ...(seg.via || []), [toStop.lat, toStop.lng]];
}

/** Leaflet popups take HTML strings, so the Lucide `arrow-up-right` icon is inlined. */
function popupMapsLink(query: string): string {
  return `<a href="${gmapsUrl(query)}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:3px;margin-top:6px;font-size:11px;font-weight:600;color:#3D5A80;text-decoration:none;">Open in Google Maps<svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg></a>`;
}

function hasSize(map: L.Map): boolean {
  const { clientWidth, clientHeight } = map.getContainer();
  const known = map.getSize();
  return clientWidth > 0 && clientHeight > 0 && known.x > 0 && known.y > 0;
}

export function RouteMap({
  selection,
  activeStop,
  currentDay,
  isVisible,
  focusStopOnShow,
  onSelectDay,
  onSwitchToPlan,
}: RouteMapProps) {
  const { stops: STOPS, days: DAYS } = useItinerary();
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersByIdRef = useRef<Record<string, L.Marker>>({});
  const segmentLinesRef = useRef<Record<string, SegmentEntry>>({});
  const dayTripLayerRef = useRef<L.LayerGroup | null>(null);
  const highlightLineRef = useRef<L.Polyline | null>(null);
  const onSelectDayRef = useRef(onSelectDay);
  const selectionRef = useRef(selection);
  // Set when a view change was skipped because the map had no size.
  const needsFocusRef = useRef(false);
  const [showDayTrips, setShowDayTrips] = useState(true);

  const regionTheme = getRegionTheme(activeStop.id);

  useEffect(() => {
    onSelectDayRef.current = onSelectDay;
  }, [onSelectDay]);

  useEffect(() => {
    selectionRef.current = selection;
  }, [selection]);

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
      const pts = getSegmentPoints(seg, STOPS);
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
            color: '#C28229',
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
        html: `<div style="width:14px;height:14px;border-radius:9999px;background:#C28229;border:2px solid #fff;box-shadow:0 2px 6px rgba(28,25,23,0.32);"></div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7],
      });
      const marker = L.marker([dt.lat, dt.lng], { icon: dtIcon }).addTo(dayTripLayer);
      marker.bindPopup(`
        <div style="min-width:160px;">
          <div style="font-weight:700;font-size:13px;color:#1C1917;">${dt.name}</div>
          <div style="font-size:11px;color:#57534E;margin-top:2px;"><span style="font-weight:600;">Day ${dt.day}</span><br />${dt.note}</div>
          ${popupMapsLink(dt.name)}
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
          <div style="font-weight:700;font-size:14px;color:#1C1917;">${stop.num}. ${stop.name}</div>
          <div class="fact-row" style="font-size:12px;color:#57534E;margin-top:2px;"><span>${stop.dates}</span><span>${stop.nights > 0 ? formatNights(stop.nights) : 'Transit/Flight'}</span></div>
          <div style="font-size:11px;color:#8A817C;margin-top:3px;">${stop.tag}</div>
          ${popupMapsLink(stop.mapQ)}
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

    if (hasSize(map)) {
      const bounds = L.latLngBounds(STOPS.map(s => [s.lat, s.lng] as LatLngTuple));
      map.fitBounds(bounds, { padding: [36, 36] });
    } else {
      needsFocusRef.current = true;
    }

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
      const map = mapRef.current;
      if (!map) return;
      map.invalidateSize();
      if (!hasSize(map) || !(focusStopOnShow || needsFocusRef.current)) return;
      needsFocusRef.current = false;
      const dayObj = DAYS.find(d => d.day === selectionRef.current.day);
      const stop = STOPS.find(s => s.id === dayObj?.stopId);
      if (!stop) return;
      map.setView([stop.lat, stop.lng], 8, { animate: false });
      markersByIdRef.current[stop.id]?.openPopup();
    }, 60);
    return () => window.clearTimeout(timer);
  }, [isVisible, focusStopOnShow]);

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
        const pts = entry ? entry.pts : getSegmentPoints(seg, STOPS);
        if (pts.length >= 2) {
          highlightLineRef.current = L.polyline(pts, {
            color: '#1C1917',
            weight: 6,
            opacity: 0.4,
          }).addTo(map);
        }
      }
    }

    // Leaflet throws on NaN coordinates if it animates a hidden, zero-size map,
    // which would unmount the whole app. Catch up when the map is next shown.
    if (!hasSize(map)) {
      needsFocusRef.current = true;
      return;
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
    <div className="relative h-full lg:h-auto lg:card-editorial lg:p-3">
      <div className="relative h-full lg:h-[560px] lg:rounded-[14px] overflow-hidden">
        <div
          ref={mapContainerRef}
          id="map"
          className="w-full h-full bg-[#EFEAE2]"
        />

        {/* Floating Glass Top Bar (Mobile) + Reset Button (Desktop) */}
        <div className="absolute top-3 right-3 left-14 lg:left-auto z-[400] flex items-center justify-end gap-2 pointer-events-none">
          <label className="lg:hidden pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-[#FAF8F5]/92 backdrop-blur-md border border-[#E7E1D8] text-[#1C1917] shadow-sm cursor-pointer">
            <input
              type="checkbox"
              className="rounded accent-[#C28229]"
              checked={showDayTrips}
              onChange={e => setShowDayTrips(e.target.checked)}
            />
            <span>Day Trips</span>
          </label>
          <button
            type="button"
            onClick={handleFitFullRoute}
            className="pointer-events-auto px-3 py-1.5 rounded-full text-xs font-semibold bg-[#FAF8F5]/92 backdrop-blur-md border border-[#E7E1D8] text-[#1C1917] hover:bg-white shadow-sm transition cursor-pointer"
          >
            Full Route
          </button>
        </div>

        {/* Mobile Floating Selected-Base Card */}
        <div className="lg:hidden absolute bottom-3 inset-x-3 z-[400] bg-[#FAF8F5]/95 backdrop-blur-md rounded-[18px] border border-[#E7E1D8] p-3.5 shadow-lg">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5 min-w-0">
              <span
                className="w-7 h-7 rounded-full text-xs font-bold text-white flex items-center justify-center shrink-0 mt-0.5"
                style={{ backgroundColor: activeStop.color }}
              >
                {activeStop.num}
              </span>
              <div className="min-w-0">
                <div className="text-[14px] font-semibold text-[#1C1917] truncate">
                  {activeStop.name}
                </div>
                <div className="fact-row text-xs text-[#57534E]">
                  <span>{activeStop.dates}</span>
                  <span>{activeStop.nights > 0 ? formatNights(activeStop.nights) : 'Fly out'}</span>
                </div>
                <div className="text-[11px] text-[#8A817C] truncate mt-0.5">
                  {activeStop.tag}
                </div>
              </div>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={onSwitchToPlan}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold text-white transition cursor-pointer"
              style={{ backgroundColor: regionTheme.accent }}
            >
              Open Day {currentDay.day} plan
              <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
            </button>
            <a
              href={gmapsUrl(activeStop.mapQ)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold bg-white border border-[#E7E1D8] text-[#1C1917] hover:bg-[#F3EFE8] transition shrink-0"
            >
              Google Maps
              <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Desktop Legend Bar */}
      <div className="hidden lg:flex mt-3 flex-wrap items-center justify-between gap-2 text-xs text-[#57534E] px-1">
        <div className="flex flex-wrap items-center gap-3.5">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-1 rounded bg-[#B85D43] inline-block" />
            IT Rail
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-1 rounded bg-[#3F6F58] inline-block" />
            6D Car
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-1 rounded bg-[#3D5A80] inline-block" />
            CH Rail
          </span>
          <label className="inline-flex items-center gap-1.5 cursor-pointer font-medium text-[#9A6318]">
            <input
              type="checkbox"
              className="rounded accent-[#C28229]"
              checked={showDayTrips}
              onChange={e => setShowDayTrips(e.target.checked)}
            />
            <span>Day Trips</span>
          </label>
        </div>
        <span className="text-[#8A817C]">Tap pin for Google Maps &amp; day</span>
      </div>
    </div>
  );
}
