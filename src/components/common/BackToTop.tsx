import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const onChat = (e: Event) => setChatOpen(Boolean((e as CustomEvent).detail?.open));
    window.addEventListener("nti-chat", onChat as EventListener);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("nti-chat", onChat as EventListener);
    };
  }, []);

  if (!visible || chatOpen) return null;

  return (
    <button
      type="button"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }}
      aria-label="Back to top"
      title="Back to top"
      className="fixed bottom-20 right-4 z-40 grid h-11 w-11 place-items-center rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-white shadow-lift transition-all hover:border-brand hover:text-brand active:scale-95 sm:bottom-24 sm:right-6"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}