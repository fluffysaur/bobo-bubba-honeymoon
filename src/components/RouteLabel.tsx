import { ArrowRight, Bus, CableCar, Car, Moon, Ship, TrainFront } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Fragment } from 'react';
import { formatNights } from '../lib/itinerary';
import type { TravelMode } from '../types/itinerary';

const TRAVEL_ICONS: Record<TravelMode, LucideIcon> = {
  train: TrainFront,
  bus: Bus,
  car: Car,
  ferry: Ship,
  cablecar: CableCar,
};

export function TravelIcon({ mode, className }: { mode: TravelMode; className?: string }) {
  const Icon = TRAVEL_ICONS[mode];
  return <Icon aria-hidden="true" className={className} />;
}

/** Places in travel order, joined by arrow icons that read aloud as "to". */
export function RouteLabel({ places }: { places: string[] }) {
  return (
    <span className="inline-flex flex-wrap items-center gap-x-1.5">
      {places.map((place, idx) => (
        <Fragment key={place}>
          {idx > 0 && (
            <>
              <ArrowRight aria-hidden="true" className="w-3.5 h-3.5 shrink-0 text-[#8A817C]" />
              <span className="sr-only"> to </span>
            </>
          )}
          <span>{place}</span>
        </Fragment>
      ))}
    </span>
  );
}

/** Compact moon icon plus count, for places too tight to spell out "nights". */
export function NightsBadge({ nights }: { nights: number }) {
  return (
    <span className="inline-flex items-center gap-0.5 shrink-0">
      <Moon aria-hidden="true" className="w-3 h-3" />
      <span aria-hidden="true">{nights}</span>
      <span className="sr-only">{formatNights(nights)}</span>
    </span>
  );
}
