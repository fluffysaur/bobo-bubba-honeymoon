import { useEffect, useLayoutEffect, useRef } from 'react';
import type { PointerEvent } from 'react';

const LOCK_DISTANCE = 10;
const COMMIT_DISTANCE = 90;
const FLICK_DISTANCE = 30;
const FLICK_VELOCITY = 0.45; // px per ms
const EXIT_MS = 150;
/** Leave the screen edges to the browser's own back/forward gesture. */
const EDGE_GUARD = 20;

interface DaySwipeOptions {
  day: number;
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
}

interface Gesture {
  id: number;
  x: number;
  y: number;
  time: number;
  dragging: boolean;
}

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Finger-following horizontal swipe between days. Spread `handlers` on the
 * element holding `ref`, which also needs `touch-action: pan-y` so the browser
 * keeps vertical scrolling. Children marked `data-no-swipe` are ignored.
 */
export function useDaySwipe({
  day,
  hasPrev,
  hasNext,
  onPrev,
  onNext,
}: DaySwipeOptions) {
  const ref = useRef<HTMLDivElement | null>(null);
  const gestureRef = useRef<Gesture | null>(null);
  const exitTimerRef = useRef<number | null>(null);

  function moveTo(x: number, transitionMs: number) {
    const el = ref.current;
    if (!el) return;
    el.style.transition =
      transitionMs > 0 && !prefersReducedMotion()
        ? `transform ${transitionMs}ms cubic-bezier(0.16, 1, 0.3, 1)`
        : 'none';
    el.style.transform = x === 0 ? '' : `translateX(${x}px)`;
  }

  function clearExitTimer() {
    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
  }

  // Recentre before the new day paints, and drop any swipe it overtook.
  useLayoutEffect(() => {
    clearExitTimer();
    gestureRef.current = null;
    moveTo(0, 0);
  }, [day]);

  useEffect(() => clearExitTimer, []);

  function cancel() {
    if (gestureRef.current?.dragging) moveTo(0, 250);
    gestureRef.current = null;
  }

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (!e.isPrimary) {
      cancel();
      return;
    }
    if (
      e.pointerType === 'mouse' ||
      exitTimerRef.current !== null ||
      e.clientX < EDGE_GUARD ||
      e.clientX > window.innerWidth - EDGE_GUARD ||
      window.matchMedia('(min-width: 1024px)').matches ||
      (e.target as Element).closest('[data-no-swipe]')
    ) {
      return;
    }
    gestureRef.current = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      time: e.timeStamp,
      dragging: false,
    };
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const gesture = gestureRef.current;
    if (!gesture || gesture.id !== e.pointerId) return;
    const dx = e.clientX - gesture.x;
    const dy = e.clientY - gesture.y;
    if (!gesture.dragging) {
      if (Math.hypot(dx, dy) < LOCK_DISTANCE) return;
      if (Math.abs(dx) < Math.abs(dy) * 1.3) {
        gestureRef.current = null;
        return;
      }
      gesture.dragging = true;
    }
    const atEnd = dx > 0 ? !hasPrev : !hasNext;
    moveTo(atEnd ? dx * 0.25 : dx, 0);
  }

  function onPointerUp(e: PointerEvent<HTMLDivElement>) {
    const gesture = gestureRef.current;
    if (!gesture || gesture.id !== e.pointerId) return;
    const dx = e.clientX - gesture.x;
    const distance = Math.abs(dx);
    const velocity = distance / Math.max(1, e.timeStamp - gesture.time);
    const isFarEnough =
      distance > COMMIT_DISTANCE ||
      (distance > FLICK_DISTANCE && velocity > FLICK_VELOCITY);
    const canGo = dx > 0 ? hasPrev : hasNext;

    if (!gesture.dragging || !isFarEnough || !canGo) {
      cancel();
      return;
    }
    gestureRef.current = null;
    const go = dx > 0 ? onPrev : onNext;
    if (prefersReducedMotion()) {
      go();
      return;
    }
    moveTo(Math.sign(dx) * window.innerWidth, EXIT_MS + 20);
    exitTimerRef.current = window.setTimeout(() => {
      exitTimerRef.current = null;
      go();
    }, EXIT_MS);
  }

  return {
    ref,
    handlers: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: cancel },
  };
}
