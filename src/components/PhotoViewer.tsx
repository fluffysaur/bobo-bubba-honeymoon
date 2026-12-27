import { ArrowUpRight, ChevronLeft, ChevronRight, ImageOff, X } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { getPlacePhoto } from '../data/places';
import { gmapsUrl } from '../lib/itinerary';
import type { RegionTheme } from '../lib/region';

interface PlaceImageProps {
  src: string;
  alt: string;
  className?: string;
}

/** Fills its container, falling back to a placeholder when the photo fails. */
export function PlaceImage({ src, alt, className = '' }: PlaceImageProps) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <span
        role={alt ? 'img' : undefined}
        aria-label={alt ? `${alt}, photo unavailable` : undefined}
        className={`flex items-center justify-center bg-[#F3EFE8] text-[#8A817C] ${className}`}
      >
        <ImageOff aria-hidden="true" className="w-5 h-5" />
      </span>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={`object-cover bg-[#E7E1D8] ${className}`}
    />
  );
}

interface PhotoViewerProps {
  title: string;
  places: string[];
  fallbackImg: string;
  theme: RegionTheme;
  onClose: () => void;
}

/** Bottom sheet on mobile, centred dialog on desktop. */
export function PhotoViewer({ title, places, fallbackImg, theme, onClose }: PhotoViewerProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const stripRef = useRef<HTMLDivElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  function scrollPhotos(step: 1 | -1) {
    const strip = stripRef.current;
    strip?.scrollBy({ left: step * strip.clientWidth * 0.9, behavior: 'smooth' });
  }

  const roundButton =
    'w-11 h-11 rounded-full bg-[#F3EFE8] text-[#1C1917] flex items-center justify-center shrink-0 hover:bg-[#E7E1D8] active:scale-95 transition cursor-pointer';

  return (
    <dialog
      ref={dialogRef}
      data-no-swipe
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={e => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      className="photo-viewer anim-sheet-up fixed inset-x-0 top-auto bottom-0 m-0 w-full max-w-none max-h-[90dvh] rounded-t-[26px] bg-[#FAF8F5] text-[#1C1917] overflow-y-auto overscroll-contain lg:inset-0 lg:m-auto lg:w-[680px] lg:h-fit lg:rounded-[26px]"
    >
      <div className="pt-4 pb-[calc(24px+env(safe-area-inset-bottom,0px))] lg:pb-6">
        <div className="flex items-center justify-between gap-3 px-5 lg:px-6 mb-3.5">
          <h3 id={titleId} className="font-serif-editorial text-[24px] leading-tight">
            {title}
          </h3>
          <div className="flex gap-2 shrink-0">
            {places.length > 1 && (
              <div className="hidden lg:flex gap-2">
                <button type="button" aria-label="Previous photo" onClick={() => scrollPhotos(-1)} className={roundButton}>
                  <ChevronLeft aria-hidden="true" className="w-5 h-5" />
                </button>
                <button type="button" aria-label="Next photo" onClick={() => scrollPhotos(1)} className={roundButton}>
                  <ChevronRight aria-hidden="true" className="w-5 h-5" />
                </button>
              </div>
            )}
            <button type="button" aria-label="Close photos" onClick={() => dialogRef.current?.close()} className={roundButton}>
              <X aria-hidden="true" className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div
          ref={stripRef}
          className="flex gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory px-5 scroll-px-5 lg:px-6 lg:scroll-px-6"
        >
          {places.map(place => {
            const photo = getPlacePhoto(place, fallbackImg);
            return (
              <figure key={place} className={`snap-start shrink-0 ${places.length > 1 ? 'w-[86%]' : 'w-full'}`}>
                <PlaceImage
                  src={photo.img}
                  alt={photo.label}
                  className="w-full h-[min(320px,50dvh)] lg:h-[min(400px,55dvh)] rounded-[20px]"
                />
                <figcaption className="mt-3 flex items-center justify-between gap-3 text-[14.5px] font-semibold">
                  {photo.label}
                  <a
                    href={gmapsUrl(place)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${photo.label} in Google Maps`}
                    className="inline-flex items-center gap-1.5 shrink-0 min-h-11 px-4 rounded-full text-[13px] active:scale-95 transition"
                    style={{ backgroundColor: theme.soft, color: theme.text }}
                  >
                    Maps
                    <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
                  </a>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </dialog>
  );
}
