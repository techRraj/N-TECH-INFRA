import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Moon, Sun, ChevronDown, ArrowUpRight, Sparkles } from "lucide-react";
import { primaryNav, servicesMegaMenu } from "@/data/navigation";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/utils/cn";
export function Navbar() {
    const [open, setOpen] = useState(false);
    const [mega, setMega] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { dark, toggle } = useTheme();
    const location = useLocation();
    useEffect(() => {
        setOpen(false);
        setMega(false);
    }, [location.pathname]);
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 10);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);
    useEffect(() => {
        const onKey = (e) => {
            if (e.key === "Escape")
                setMega(false);
        };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, []);
    return (_jsxs("header", { className: cn("fixed inset-x-0 top-0 z-50 transition-all duration-300", scrolled || open || mega
            ? "border-b border-[color:var(--line)] bg-surface/90 backdrop-blur-xl shadow-[0_4px_24px_-12px_rgba(11,18,32,0.18)]"
            : "bg-surface/60 backdrop-blur-md"), children: [_jsxs("div", { className: "shell flex h-[76px] items-center justify-between gap-3", children: [_jsxs(Link, { to: "/", className: "flex shrink-0 items-center gap-3 whitespace-nowrap", children: [_jsx("span", { className: "grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand to-cyan font-mono text-xs font-bold text-white shadow-[0_6px_16px_-4px_rgba(37,99,235,0.6)]", children: "NT" }), _jsxs("span", { className: "leading-tight", children: [_jsx("span", { className: "block text-sm font-bold tracking-tight text-ink-900 dark:text-white", children: "N TECH INFRA" }), _jsx("span", { className: "block font-mono text-[9px] uppercase tracking-[0.18em] text-brand", children: "IT Solutions" })] })] }), _jsx("nav", { className: "hidden xl:flex items-center gap-0.5", "aria-label": "Primary", children: primaryNav.map((item) => {
                            if (item.mega) {
                                return (_jsxs("div", { className: "relative", onMouseEnter: () => setMega(true), onMouseLeave: () => setMega(false), children: [_jsxs("button", { className: cn("flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-[13.5px] font-medium transition-colors", mega || location.pathname.startsWith("/services")
                                                ? "bg-brand/10 text-brand"
                                                : "text-ink/80 dark:text-slate-200 hover:text-ink-900 dark:hover:text-white"), "aria-expanded": mega, "aria-haspopup": "true", onClick: () => setMega((v) => !v), children: [item.label, _jsx(ChevronDown, { className: cn("h-3.5 w-3.5 transition-transform", mega && "rotate-180") })] }), mega && (_jsx("div", { className: "absolute left-1/2 top-full z-50 w-[min(1080px,92vw)] -translate-x-1/2 pt-3 animate-fade-up", children: _jsxs("div", { className: "overflow-hidden rounded-2xl border border-[color:var(--line)] bg-[color:var(--surface)] p-6 shadow-lift", children: [_jsxs("div", { className: "mb-5 flex items-center justify-between border-b border-[color:var(--line)] pb-3", children: [_jsxs("div", { className: "flex items-center gap-2 text-sm font-semibold text-ink-900 dark:text-white", children: [_jsx(Sparkles, { className: "h-4 w-4 text-brand" }), "Enterprise IT Service Capabilities"] }), _jsx(Link, { to: "/services", className: "text-xs font-medium text-brand hover:underline", children: "View all 26 services \u2192" })] }), _jsx("div", { className: "grid grid-cols-5 gap-5", children: servicesMegaMenu.map((group) => (_jsxs("div", { children: [_jsx("p", { className: "mb-3 font-mono text-[10px] font-semibold uppercase tracking-wider text-brand", children: group.title }), _jsx("ul", { className: "space-y-1.5", children: group.items.map((it) => (_jsx("li", { children: _jsxs(Link, { to: it.to, className: "group block rounded-lg px-2 py-1.5 transition-colors hover:bg-brand/[0.06]", children: [_jsx("span", { className: "block text-[13px] font-medium text-ink-900 dark:text-white group-hover:text-brand", children: it.label }), _jsx("span", { className: "block text-[11px] text-ink/60 dark:text-slate-400", children: it.blurb })] }) }, it.to))) })] }, group.title))) })] }) }))] }, item.to));
                            }
                            return (_jsx(NavLink, { to: item.to, end: item.to === "/", className: ({ isActive }) => cn("whitespace-nowrap rounded-full px-3 py-2 text-[13.5px] font-medium transition-colors", isActive
                                    ? "bg-brand/10 text-brand"
                                    : "text-ink/80 dark:text-slate-200 hover:text-ink-900 dark:hover:text-white"), children: item.label }, item.to));
                        }) }), _jsxs("div", { className: "flex shrink-0 items-center gap-2", children: [_jsx("button", { onClick: toggle, "aria-label": dark ? "Switch to light mode" : "Switch to dark mode", className: "grid h-9 w-9 place-items-center rounded-full border border-[color:var(--line-strong)] text-ink/80 transition-colors hover:border-brand/40 hover:text-brand dark:text-slate-200", children: dark ? _jsx(Sun, { className: "h-4 w-4" }) : _jsx(Moon, { className: "h-4 w-4" }) }), _jsxs(Link, { to: "/contact", className: "btn-primary hidden sm:inline-flex !px-4 !py-2 text-[13px]", children: ["Let's Talk ", _jsx(ArrowUpRight, { className: "h-3.5 w-3.5" })] }), _jsx("button", { className: "xl:hidden grid h-9 w-9 place-items-center rounded-full border border-[color:var(--line-strong)]", onClick: () => setOpen((v) => !v), "aria-label": "Toggle menu", "aria-expanded": open, children: open ? _jsx(X, { className: "h-4 w-4" }) : _jsx(Menu, { className: "h-4 w-4" }) })] })] }), open && (_jsx("div", { className: "xl:hidden border-t border-[color:var(--line)] bg-[color:var(--surface)]", children: _jsxs("nav", { className: "shell grid grid-cols-2 gap-1.5 py-4", "aria-label": "Mobile", children: [primaryNav.map((item) => (_jsx(NavLink, { to: item.to, end: item.to === "/", className: ({ isActive }) => cn("rounded-xl px-3.5 py-2.5 text-sm font-medium whitespace-nowrap", isActive
                                ? "bg-brand/10 text-brand"
                                : "text-ink-900 dark:text-white hover:bg-[color:var(--surface-2)]"), children: item.label }, item.to))), _jsxs(Link, { to: "/contact", className: "btn-primary col-span-2 mt-2", children: ["Let's Talk ", _jsx(ArrowUpRight, { className: "h-4 w-4" })] })] }) }))] }));
}
