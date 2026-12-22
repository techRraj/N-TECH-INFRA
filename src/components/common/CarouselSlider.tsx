import { Children, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/utils/cn";

interface CarouselSliderProps {
  children: React.ReactNode;
  autoPlayMs?: number;
  className?: string;
  itemsPerViewDesktop?: number;
}

export function CarouselSlider({
  children,
  autoPlayMs = 5000,
  className,
}: CarouselSliderProps) {
  const slides = Children.toArray(children);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const dragStartX = useRef<number | null>(null);

  const total = slides.length;

  const goTo = (i: number) => {
    if (total === 0) return;
    setIndex(((i % total) + total) % total);
  };

  const next = () => goTo(index + 1);
  const prev = () => goTo(index - 1);

  useEffect(() => {
    if (!autoPlayMs || paused || total <= 1) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % total);
    }, autoPlayMs);
    return () => clearInterval(timer);
  }, [autoPlayMs, paused, total]);

  // Pointer drag (mouse)
  const onPointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
    setPaused(true);
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current !== null) {
      const diff = e.clientX - dragStartX.current;
      if (Math.abs(diff) > 45) {
        diff < 0 ? next() : prev();
      }
    }
    dragStartX.current = null;
    setPaused(false);
  };

  // Touch swipe
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setPaused(true);
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current !== null) {
      const diff = e.changedTouches[0].clientX - touchStartX.current;
      if (Math.abs(diff) > 45) {
        diff < 0 ? next() : prev();
      }
    }
    touchStartX.current = null;
    setPaused(false);
  };

  return (
    <div
      className={cn("relative", className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      role="region"
      aria-roledescription="carousel"
    >
      {/* Slides viewport */}
      <div className="overflow-hidden rounded-2xl">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((slide, i) => (
            <div key={i} className="w-full shrink-0 px-0.5" aria-hidden={i !== index}>
              {slide}
            </div>
          ))}
        </div>
      </div>

      {/* Controls: Arrows + Counter + Dots */}
      {total > 1 && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="grid h-10 w-10 place-items-center rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-white hover:border-brand hover:text-brand active:scale-95 transition-all"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="grid h-10 w-10 place-items-center rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-white hover:border-brand hover:text-brand active:scale-95 transition-all"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <span className="ml-2 font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
          </div>

          <div className="flex items-center gap-1.5" role="tablist" aria-label="Slide pagination">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => goTo(i)}
                className={cn(
                  "h-2.5 rounded-full transition-all",
                  i === index
                    ? "w-8 bg-brand"
                    : "w-2.5 bg-slate-300 dark:bg-slate-700 hover:bg-brand/60"
                )}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}