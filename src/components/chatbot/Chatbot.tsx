import { lazy, Suspense, useEffect, useState } from "react";
import { MessageSquare } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

const ChatPanel = lazy(() => import("./ChatPanel"));

export function Chatbot() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    window.dispatchEvent(new CustomEvent("nti-chat", { detail: { open } }));
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed inset-0 z-[60] sm:inset-auto sm:bottom-24 sm:right-6 sm:z-50"
          >
            <Suspense fallback={null}>
              <ChatPanel onClose={() => setOpen(false)} />
            </Suspense>
          </motion.div>
        )}
      </AnimatePresence>

      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label="Open assistant"
          className="fixed bottom-4 right-4 z-50 grid h-12 w-12 place-items-center rounded-full bg-brand text-white shadow-lift hover:bg-brand-600 active:scale-95 transition-colors sm:bottom-6 sm:right-6"
        >
          <MessageSquare className="h-5 w-5" />
        </button>
      )}
    </>
  );
}