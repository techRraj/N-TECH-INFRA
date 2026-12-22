import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { lazy, Suspense, useState } from "react";
import { MessageSquare } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
const ChatPanel = lazy(() => import("./ChatPanel"));
export function Chatbot() {
    const [open, setOpen] = useState(false);
    return (_jsxs(_Fragment, { children: [_jsx(AnimatePresence, { children: open && (_jsx(motion.div, { initial: { opacity: 0, y: 16, scale: 0.98 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: 12, scale: 0.98 }, transition: { duration: 0.22, ease: "easeOut" }, className: "fixed bottom-20 right-4 z-50 sm:right-6 sm:bottom-24", children: _jsx(Suspense, { fallback: null, children: _jsx(ChatPanel, { onClose: () => setOpen(false) }) }) })) }), _jsx("button", { onClick: () => setOpen((v) => !v), "aria-label": open ? "Close assistant" : "Open assistant", className: "fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 grid h-12 w-12 place-items-center rounded-full bg-brand text-white shadow-lift hover:bg-brand-600 transition-colors", children: _jsx(MessageSquare, { className: "h-5 w-5" }) })] }));
}
