"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

type CarouselProps = {
  images: readonly { src: ImageProps["src"]; alt: string }[];
  label?: string;
  autoplay?: boolean;
  interval?: number;
  infinite?: boolean;
  showArrows?: boolean;
  showDots?: boolean;
};

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function watchMotion(update: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

function nextIndex(current: number, step: number, count: number, infinite: boolean) {
  if (infinite) return (current + step + count) % count;
  return Math.max(0, Math.min(current + step, count - 1));
}

// The playground shares playback with its panel. Standalone carousels keep it local.
export function useCarouselPlayback(count: number, autoplay: boolean, infinite: boolean) {
  const [index, setIndex] = useState(0);
  const [playOverride, setPlayOverride] = useState<boolean | null>(null);
  const reduceMotion = useSyncExternalStore(watchMotion, reducedMotion, () => true);
  const active = Math.min(index, count - 1);
  const atEnd = !infinite && active === count - 1;
  const playing = autoplay && count > 1 && !atEnd && (playOverride ?? !reduceMotion);

  function togglePlayback() {
    if (atEnd) setIndex(0);
    setPlayOverride(!playing);
  }

  function resetPlayback() {
    setIndex(0);
    setPlayOverride(null);
  }

  return { active, atEnd, playing, setIndex, setPlayOverride, togglePlayback, resetPlayback };
}

export default function ImageCarousel(props: CarouselProps) {
  const playback = useCarouselPlayback(
    props.images.length, props.autoplay ?? false, props.infinite ?? true
  );
  return <ControlledCarousel {...props} playback={playback} />;
}

export function ControlledCarousel({
  images, label = "Image gallery", autoplay = false, interval = 3000,
  infinite = true, showArrows = true, showDots = true, playback,
}: CarouselProps & { playback: ReturnType<typeof useCarouselPlayback> }) {
  const { active, atEnd, playing, setIndex, setPlayOverride, togglePlayback } = playback;
  const [hovered, setHovered] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const count = images.length;
  const running = playing && !hovered;

  useEffect(() => {
    if (!running || !Number.isFinite(interval) || interval <= 0) return;

    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setIndex(current => nextIndex(current, 1, count, infinite));
    }, interval);

    return () => window.clearInterval(timer);
  }, [running, interval, count, infinite, setIndex]);

  if (count === 0) return <p>No images available.</p>;

  function select(target: number) {
    setPlayOverride(false);
    setIndex(target);
  }

  function move(step: number) {
    select(nextIndex(active, step, count, infinite));
  }

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}
      tabIndex={count > 1 ? 0 : undefined} className="rounded-lg"
      onFocus={event => {
        if (event.target === event.currentTarget) setPlayOverride(false);
      }}
      onKeyDown={event => {
        if (count < 2 || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
        if (event.key === "ArrowLeft") move(-1);
        else if (event.key === "ArrowRight") move(1);
        else if (event.key === "Home") select(0);
        else if (event.key === "End") select(count - 1);
        else return;
        event.preventDefault();
      }}
    >
      <div className="relative aspect-[1.55] touch-pan-y touch-pinch-zoom overflow-hidden rounded-lg bg-subtle"
        onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(true); }}
        onPointerLeave={() => setHovered(false)}
        onTouchStart={event => {
          const touch = event.touches[0];
          touchStart.current = event.touches.length === 1
            ? { x: touch.clientX, y: touch.clientY } : null;
        }}
        onTouchCancel={() => { touchStart.current = null; }}
        onTouchEnd={event => {
          const start = touchStart.current;
          touchStart.current = null;
          if (!start || count < 2) return;
          const dx = event.changedTouches[0].clientX - start.x;
          const dy = event.changedTouches[0].clientY - start.y;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
        }}
      >
        <Image src={images[active].src} alt={images[active].alt} fill
          draggable={false} className="object-cover" sizes="(min-width: 1024px) 640px, 90vw" />
        {autoplay && count > 1 && (
          <button type="button" onClick={togglePlayback}
            className="absolute bottom-2 left-2 flex min-h-10 cursor-pointer items-center gap-2 rounded-full bg-black/70 px-3 text-sm font-medium text-white focus-visible:outline-white">
            <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span>
            {playing ? "Pause" : atEnd ? "Replay" : "Play"}
            <span className="sr-only"> slideshow</span>
          </button>
        )}
        {showArrows && count > 1 && [-1, 1].map(step => (
          <button key={step} type="button" onClick={() => move(step)}
            aria-label={step < 0 ? "Previous image" : "Next image"}
            disabled={!infinite && (step < 0 ? active === 0 : atEnd)}
            className={`absolute top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/95 text-slate-950 shadow-md disabled:opacity-40 ${step < 0 ? "left-2" : "right-2"}`}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d={step < 0 ? "m15 5-7 7 7 7" : "m9 5 7 7-7 7"} />
            </svg>
          </button>
        ))}
        <span className="absolute bottom-3 right-3 rounded-full bg-black/70 px-3 py-1 text-sm text-white"
          aria-live={running ? "off" : "polite"} aria-atomic="true">
          {active + 1} / {count}
          <span className="sr-only"> {images[active].alt}</span>
        </span>
      </div>
      {showDots && count > 1 && (
        <div className="flex flex-wrap justify-center pt-1">
          {images.map((image, i) => (
            <button key={i} type="button" onClick={() => select(i)}
              aria-label={`Show image ${i + 1}: ${image.alt}`}
              aria-current={active === i ? "true" : undefined}
              className="grid h-11 w-9 cursor-pointer place-items-center rounded-full">
              <span className={`h-2.5 rounded-full ${active === i ? "w-7 bg-accent" : "w-2.5 bg-muted/60"}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
