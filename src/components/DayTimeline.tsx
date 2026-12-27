import { ArrowRight, Clock, MoonStar, Sun, Sunrise, Ticket } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useState } from 'react';
import { getPlacePhoto } from '../data/places';
import type { RegionTheme } from '../lib/region';
import type { ActivityItem, DayPlan, TravelItem } from '../types/itinerary';
import { PhotoViewer, PlaceImage } from './PhotoViewer';
import { TravelIcon } from './RouteLabel';

const PERIODS: Array<{
  key: 'morning' | 'afternoon' | 'evening';
  label: string;
  Icon: LucideIcon;
}> = [
  { key: 'morning', label: 'Morning', Icon: Sunrise },
  { key: 'afternoon', label: 'Afternoon', Icon: Sun },
  { key: 'evening', label: 'Evening', Icon: MoonStar },
];

const BADGE =
  'absolute left-0 w-[26px] h-[26px] rounded-full flex items-center justify-center ring-[3px] ring-[#FAF8F5]';

function TimeLabel({ time, theme }: { time: string; theme: RegionTheme }) {
  return (
    <time dateTime={time} className="block text-[13px] font-bold tabular-nums" style={{ color: theme.accent }}>
      {time}
    </time>
  );
}

function TravelRow({ item, theme }: { item: TravelItem; theme: RegionTheme }) {
  const { route } = item;
  return (
    <>
      <span className={`${BADGE} top-2.5 text-white`} style={{ backgroundColor: theme.accent }}>
        <TravelIcon mode={item.mode} className="w-[15px] h-[15px]" />
      </span>
      <div className="rounded-[14px] bg-white border border-[#E7E1D8] px-3.5 py-3">
        {item.time && <TimeLabel time={item.time} theme={theme} />}
        {'label' in route ? (
          <div className="text-[14px] font-semibold text-[#1C1917]">{route.label}</div>
        ) : (
          <>
            <div className="flex items-center gap-2 text-[14px] leading-snug font-semibold text-[#1C1917]">
              <span>{route.from}</span>
              <span
                aria-hidden="true"
                className="flex-1 min-w-2 border-t-2 border-dotted opacity-50"
                style={{ borderColor: theme.accent }}
              />
              <ArrowRight aria-hidden="true" className="w-4 h-4 shrink-0" style={{ color: theme.accent }} />
              <span className="sr-only"> to </span>
              <span className="text-right">{route.to}</span>
            </div>
            {route.via && <div className="text-[13px] text-[#57534E] mt-0.5">via {route.via}</div>}
          </>
        )}
        {item.service && <div className="text-[13px] text-[#57534E] mt-0.5">{item.service}</div>}
        {(item.duration || item.price) && (
          <div className="flex flex-wrap gap-x-3.5 gap-y-1 mt-1.5 text-[12.5px] font-medium text-[#57534E]">
            {item.duration && (
              <span className="inline-flex items-center gap-1.5">
                <Clock aria-hidden="true" className="w-3.5 h-3.5 text-[#8A817C]" />
                {item.duration}
              </span>
            )}
            {item.price && (
              <span className="inline-flex items-center gap-1.5">
                <Ticket aria-hidden="true" className="w-3.5 h-3.5 text-[#8A817C]" />
                {item.price}
              </span>
            )}
          </div>
        )}
        {item.note && <div className="text-[12.5px] leading-snug text-[#57534E] mt-1.5">{item.note}</div>}
      </div>
    </>
  );
}

interface PhotoStackProps {
  title: string;
  places: string[];
  fallbackImg: string;
  theme: RegionTheme;
}

function PhotoStack({ title, places, fallbackImg, theme }: PhotoStackProps) {
  const [isOpen, setIsOpen] = useState(false);
  const isStack = places.length > 1;
  const sheet = 'absolute inset-0 rounded-[16px] border';
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={isStack ? `View ${places.length} photos of ${title}` : `View photo of ${title}`}
        onClick={() => setIsOpen(true)}
        className="relative w-[84px] h-[84px] shrink-0 active:scale-95 transition-transform cursor-pointer"
      >
        {isStack && (
          <>
            <span className={`${sheet} rotate-[7deg]`} style={{ backgroundColor: theme.border, borderColor: theme.border }} />
            <span className={`${sheet} -rotate-[5deg]`} style={{ backgroundColor: theme.soft, borderColor: theme.border }} />
          </>
        )}
        <PlaceImage src={getPlacePhoto(places[0], fallbackImg).img} alt="" className="relative w-full h-full rounded-[16px]" />
        {isStack && (
          <span className="absolute right-1.5 bottom-1.5 px-1.5 rounded-lg bg-[#1C1917]/85 text-white text-[11.5px] leading-5 font-semibold">
            {places.length}
          </span>
        )}
      </button>
      {isOpen && (
        <PhotoViewer
          title={title}
          places={places}
          fallbackImg={fallbackImg}
          theme={theme}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
}

function ActivityRow({ item, fallbackImg, theme }: { item: ActivityItem; fallbackImg: string; theme: RegionTheme }) {
  return (
    <>
      <span
        className="absolute left-2 top-1.5 w-2.5 h-2.5 rounded-full border-2 ring-[3px] ring-[#FAF8F5]"
        style={{ borderColor: theme.accent, backgroundColor: item.time ? theme.accent : '#FAF8F5' }}
      />
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          {item.time && <TimeLabel time={item.time} theme={theme} />}
          <div className="text-[14.5px] leading-snug font-semibold text-[#1C1917]">{item.lead}</div>
          {item.detail && (
            <div className="text-[13.5px] leading-normal text-[#57534E] mt-0.5">{item.detail}</div>
          )}
        </div>
        {item.places && item.places.length > 0 && (
          <PhotoStack
            key={item.places.join()}
            title={item.lead}
            places={item.places}
            fallbackImg={fallbackImg}
            theme={theme}
          />
        )}
      </div>
    </>
  );
}

interface DayTimelineProps {
  day: DayPlan;
  fallbackImg: string;
  theme: RegionTheme;
}

export function DayTimeline({ day, fallbackImg, theme }: DayTimelineProps) {
  return (
    <div className="relative">
      <span
        aria-hidden="true"
        className="absolute left-3 top-3 bottom-3 w-0.5"
        style={{ backgroundColor: theme.border }}
      />
      {PERIODS.map(({ key, label, Icon }) => {
        const items = day[key];
        return (
          <section key={key} aria-label={label} className="pb-5 last:pb-0">
            <h3
              className="relative pl-[38px] mb-3 text-[13px] leading-[26px] font-semibold"
              style={{ color: theme.text }}
            >
              <span className={`${BADGE} top-0`} style={{ backgroundColor: theme.soft, color: theme.accent }}>
                <Icon aria-hidden="true" className="w-[15px] h-[15px]" />
              </span>
              {label}
            </h3>
            {items.length > 0 ? (
              <ol className="space-y-4">
                {items.map((item, idx) => (
                  <li key={idx} className="relative pl-[38px]">
                    {item.kind === 'travel' ? (
                      <TravelRow item={item} theme={theme} />
                    ) : (
                      <ActivityRow item={item} fallbackImg={fallbackImg} theme={theme} />
                    )}
                  </li>
                ))}
              </ol>
            ) : (
              <p className="pl-[38px] text-[13.5px] text-[#8A817C]">Nothing planned. Keep it free.</p>
            )}
          </section>
        );
      })}
    </div>
  );
}
