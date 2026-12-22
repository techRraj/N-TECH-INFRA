import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";
const columns = [
    {
        title: "Company",
        links: [
            { label: "About", to: "/about" },
            { label: "Leadership", to: "/leadership" },
            { label: "Careers", to: "/careers" },
            { label: "Contact", to: "/contact" },
        ],
    },
    {
        title: "Services",
        links: [
            { label: "Web Development", to: "/services/web-development" },
            { label: "AI Solutions", to: "/services/ai-development" },
            { label: "Cloud Solutions", to: "/services/cloud-computing" },
            { label: "Mobile Applications", to: "/services/mobile-app-development" },
            { label: "IT Consulting", to: "/services/it-consulting" },
        ],
    },
    {
        title: "Resources",
        links: [
            { label: "Blog", to: "/blog" },
            { label: "FAQs", to: "/faq" },
            { label: "Privacy Policy", to: "/privacy-policy" },
            { label: "Terms", to: "/terms-and-conditions" },
        ],
    },
];
export function Footer() {
    return (_jsxs("footer", { className: "mt-24 border-t border-[color:var(--line)] bg-white dark:bg-navy", children: [_jsxs("div", { className: "shell grid gap-10 py-14 md:grid-cols-5", children: [_jsxs("div", { className: "md:col-span-2", children: [_jsxs("div", { className: "flex items-center gap-2 font-semibold text-ink-900 dark:text-white", children: [_jsx("span", { className: "grid h-8 w-8 place-items-center rounded-md bg-brand text-white font-mono text-xs", children: "NT" }), "N TECH INFRA"] }), _jsx("p", { className: "mt-3 max-w-xs text-sm text-ink/70 dark:text-slate-400", children: "Modern technology services, intelligent digital solutions, and reliable software engineering." })] }), columns.map((col) => (_jsxs("div", { children: [_jsx("p", { className: "mb-3 font-mono text-[11px] uppercase tracking-wider text-ink/60 dark:text-slate-400", children: col.title }), _jsx("ul", { className: "space-y-2", children: col.links.map((l) => (_jsx("li", { children: _jsx(Link, { to: l.to, className: "text-sm text-ink/80 dark:text-slate-300 hover:text-brand", children: l.label }) }, l.to))) })] }, col.title)))] }), _jsx("div", { className: "border-t border-[color:var(--line)]", children: _jsxs("div", { className: "shell flex flex-col items-start gap-3 py-6 text-xs text-ink/60 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between", children: [_jsxs("p", { children: ["\u00A9 ", new Date().getFullYear(), " N TECH INFRA. All rights reserved."] }), _jsxs("button", { onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }), className: "inline-flex items-center gap-1 hover:text-brand", children: ["Back to top ", _jsx(ArrowUp, { className: "h-3.5 w-3.5" })] })] }) })] }));
}
