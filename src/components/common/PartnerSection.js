import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { BadgeCheck, Handshake, Globe2 } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { partnerLogos } from "./PartnerLogos";
import { cn } from "@/utils/cn";
export function PartnerMarquee() {
    const doubled = [...partnerLogos, ...partnerLogos];
    return (_jsx("section", { className: "border-y border-slate-200 dark:border-slate-800 bg-surface-2/70 py-10 overflow-hidden", children: _jsxs("div", { className: "shell", children: [_jsxs("div", { className: "flex flex-col items-center text-center", children: [_jsxs("span", { className: "eyebrow-pill", children: [_jsx(Handshake, { className: "h-3.5 w-3.5" }), "Authorized Technology & Platform Ecosystem"] }), _jsx("p", { className: "mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400", children: "We build and integrate with industry-standard cloud, AI, payment, CRM, and DevOps platforms." })] }), _jsxs("div", { className: "marquee-wrapper relative mt-8 overflow-hidden", children: [_jsx("div", { className: "pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[color:var(--shell)] to-transparent" }), _jsx("div", { className: "pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[color:var(--shell)] to-transparent" }), _jsx("div", { className: "marquee-track flex gap-3", children: doubled.map((item, i) => (_jsxs("div", { className: "logo-pill min-w-[210px] justify-start !px-4 !py-3", children: [item.logo, _jsxs("div", { className: "text-left leading-tight", children: [_jsx("span", { className: "block text-sm font-semibold text-slate-900 dark:text-white", children: item.name }), _jsx("span", { className: "block font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400", children: item.badge })] })] }, `${item.name}-${i}`))) })] })] }) }));
}
export function PartnerDirectory() {
    const categories = ["All", "Cloud", "AI & Data", "Enterprise", "DevOps & Design"];
    const [active, setActive] = useState("All");
    const filtered = partnerLogos.filter((p) => {
        if (active === "All")
            return true;
        if (active === "Cloud")
            return /Cloud|Infrastructure|Edge|CDN|Frontend Cloud/i.test(p.category);
        if (active === "AI & Data")
            return /AI|Data|Database|LLM/i.test(p.category);
        if (active === "Enterprise")
            return /CRM|Payment|SMS|Collaboration/i.test(p.category);
        if (active === "DevOps & Design")
            return /Container|Orchestration|CI\/CD|Design/i.test(p.category);
        return true;
    });
    return (_jsx("section", { className: "section", children: _jsxs("div", { className: "shell", children: [_jsxs("div", { className: "flex flex-col justify-between gap-6 md:flex-row md:items-end", children: [_jsxs(Reveal, { children: [_jsxs("span", { className: "eyebrow-pill", children: [_jsx(BadgeCheck, { className: "h-3.5 w-3.5" }), "Collaborations & Verified Ecosystem"] }), _jsx("h2", { className: "h2 mt-4 max-w-2xl", children: "Trusted platforms we engineer with and integrate into your stack." })] }), _jsx(Reveal, { delay: 0.06, children: _jsxs("div", { className: "flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400", children: [_jsx(Globe2, { className: "h-4 w-4 text-brand" }), _jsx("span", { children: "Enterprise-grade integrations & standards" })] }) })] }), _jsx("div", { className: "mt-8 flex flex-wrap gap-2", children: categories.map((cat) => (_jsx("button", { type: "button", onClick: () => setActive(cat), className: cn("rounded-full px-4 py-2 text-xs font-semibold transition-all", active === cat
                            ? "bg-brand text-white shadow-brand"
                            : "border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-brand/50"), children: cat }, cat))) }), _jsx("div", { className: "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4", children: filtered.map((item, i) => (_jsx(Reveal, { delay: i * 0.03, children: _jsxs("div", { className: "card-interactive flex items-center gap-4 !p-4", children: [_jsx("div", { className: "grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-slate-100 dark:bg-slate-800", children: item.logo }), _jsxs("div", { className: "min-w-0", children: [_jsx("p", { className: "truncate text-sm font-bold text-slate-900 dark:text-white", children: item.name }), _jsx("p", { className: "truncate text-xs text-slate-500 dark:text-slate-400", children: item.category }), _jsx("span", { className: "mt-1 inline-block rounded bg-brand/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-brand dark:text-blue-300", children: item.badge })] })] }) }, item.name))) })] }) }));
}
