import type { RegionId, StopId } from '../types/itinerary';

export interface RegionTheme {
  id: RegionId;
  label: string;
  accent: string;
  soft: string;
  border: string;
  headerBg: string;
  text: string;
}

export const REGION_THEMES: Record<RegionId, RegionTheme> = {
  italy: {
    id: 'italy',
    label: 'Italy',
    accent: '#B85D43',
    soft: '#F9EDE8',
    border: '#EED5CA',
    headerBg: 'rgba(250, 244, 241, 0.94)',
    text: '#964731',
  },
  dolomites: {
    id: 'dolomites',
    label: 'Dolomites',
    accent: '#3F6F58',
    soft: '#EBF3EE',
    border: '#CFE2D7',
    headerBg: 'rgba(243, 248, 245, 0.94)',
    text: '#2E5442',
  },
  swiss: {
    id: 'swiss',
    label: 'Switzerland',
    accent: '#3D5A80',
    soft: '#ECF1F7',
    border: '#CFDCEB',
    headerBg: 'rgba(243, 246, 250, 0.94)',
    text: '#2C4363',
  },
};

export function getRegionForStop(stopId: StopId): RegionId {
  if (stopId === 'bolzano' || stopId === 'cortina' || stopId === 'ortisei') {
    return 'dolomites';
  }
  if (stopId === 'zermatt' || stopId === 'lauterbrunnen' || stopId === 'zurich') {
    return 'swiss';
  }
  return 'italy';
}

export function getRegionTheme(stopId: StopId): RegionTheme {
  return REGION_THEMES[getRegionForStop(stopId)];
}
