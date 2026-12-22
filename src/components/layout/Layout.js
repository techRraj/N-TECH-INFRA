import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { Chatbot } from "@/components/chatbot/Chatbot";
import { useLenis } from "@/hooks/useLenis";
export function Layout() {
    const location = useLocation();
    useLenis();
    return (_jsxs("div", { className: "min-h-screen flex flex-col", children: [_jsx(Navbar, {}), _jsx("main", { className: "flex-1 pt-16", children: _jsx(AnimatePresence, { mode: "wait", children: _jsx(motion.div, { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -4 }, transition: { duration: 0.25, ease: "easeOut" }, children: _jsx(Outlet, {}) }, location.pathname) }) }), _jsx(Footer, {}), _jsx(Chatbot, {})] }));
}
