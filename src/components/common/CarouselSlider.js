import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Children, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/utils/cn";
export function CarouselSlider({ children, autoPlayMs = 5000, className, }) {
    const slides = Children.toArray(children);
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const touchStartX = useRef(null);
    const dragStartX = useRef(null);
    const total = slides.length;
    const goTo = (i) => {
        if (total === 0)
            return;
        setIndex(((i % total) + total) % total);
    };
    const next = () => goTo(index + 1);
    const prev = () => goTo(index - 1);
    useEffect(() => {
        if (!autoPlayMs || paused || total <= 1)
            return;
        const timer = setInterval(() => {
            setIndex((i) => (i + 1) % total);
        }, autoPlayMs);
        return () => clearInterval(timer);
    }, [autoPlayMs, paused, total]);
    // Pointer drag (mouse)
    const onPointerDown = (e) => {
        dragStartX.current = e.clientX;
        setPaused(true);
    };
    const onPointerUp = (e) => {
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
    const onTouchStart = (e) => {
        touchStartX.current = e.touches[0].clientX;
        setPaused(true);
    };
    const onTouchEnd = (e) => {
        if (touchStartX.current !== null) {
            const diff = e.changedTouches[0].clientX - touchStartX.current;
            if (Math.abs(diff) > 45) {
                diff < 0 ? next() : prev();
            }
        }
        touchStartX.current = null;
        setPaused(false);
    };
    return (_jsxs("div", { className: cn("relative", className), onMouseEnter: () => setPaused(true), onMouseLeave: () => setPaused(false), onPointerDown: onPointerDown, onPointerUp: onPointerUp, onTouchStart: onTouchStart, onTouchEnd: onTouchEnd, role: "region", "aria-roledescription": "carousel", children: [_jsx("div", { className: "overflow-hidden rounded-2xl", children: _jsx("div", { className: "flex transition-transform duration-500 ease-out", style: { transform: `translateX(-${index * 100}%)` }, children: slides.map((slide, i) => (_jsx("div", { className: "w-full shrink-0 px-0.5", "aria-hidden": i !== index, children: slide }, i))) }) }), total > 1 && (_jsxs("div", { className: "mt-6 flex flex-wrap items-center justify-between gap-4", children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx("button", { type: "button", onClick: prev, "aria-label": "Previous slide", className: "grid h-10 w-10 place-items-center rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-white hover:border-brand hover:text-brand active:scale-95 transition-all", children: _jsx(ChevronLeft, { className: "h-5 w-5" }) }), _jsx("button", { type: "button", onClick: next, "aria-label": "Next slide", className: "grid h-10 w-10 place-items-center rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-white hover:border-brand hover:text-brand active:scale-95 transition-all", children: _jsx(ChevronRight, { className: "h-5 w-5" }) }), _jsxs("span", { className: "ml-2 font-mono text-xs font-semibold text-slate-500 dark:text-slate-400", children: [String(index + 1).padStart(2, "0"), " / ", String(total).padStart(2, "0")] })] }), _jsx("div", { className: "flex items-center gap-1.5", role: "tablist", "aria-label": "Slide pagination", children: slides.map((_, i) => (_jsx("button", { type: "button", role: "tab", "aria-selected": i === index, "aria-label": `Go to slide ${i + 1}`, onClick: () => goTo(i), className: cn("h-2.5 rounded-full transition-all", i === index
                                ? "w-8 bg-brand"
                                : "w-2.5 bg-slate-300 dark:bg-slate-700 hover:bg-brand/60") }, i))) })] }))] }));
}
