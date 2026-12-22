import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Globe2, Landmark, HeartPulse, ShoppingBag, Truck, Factory, Cloud, GraduationCap, Building2 } from "lucide-react";
import { Seo } from "@/components/common/Seo";
import { Reveal } from "@/components/animations/Reveal";
import { PageBanner } from "@/components/common/PageBanner";
const industries = [
    { name: "Finance", icon: Landmark, blurb: "Reliable, auditable systems for regulated workflows and reporting." },
    { name: "Healthcare", icon: HeartPulse, blurb: "Secure platforms and integrations that respect patient privacy." },
    { name: "Retail & E-Commerce", icon: ShoppingBag, blurb: "Fast storefronts, inventory sync, and conversion analytics." },
    { name: "Logistics", icon: Truck, blurb: "Custom software for tracking, routing, and field operations." },
    { name: "Manufacturing", icon: Factory, blurb: "ERP integration, IoT telemetry, and operational dashboards." },
    { name: "SaaS", icon: Cloud, blurb: "Multi-tenant products, billing infrastructure, and growth tooling." },
    { name: "Education", icon: GraduationCap, blurb: "Learning platforms, content systems, and institutional portals." },
    { name: "Public Sector", icon: Building2, blurb: "Accessible, dependable digital services and citizen portals." },
];
export default function Industries() {
    return (_jsxs(_Fragment, { children: [_jsx(Seo, { title: "Industries \u2014 N TECH INFRA", description: "Industries served by N TECH INFRA.", path: "/industries" }), _jsx(PageBanner, { eyebrow: "Industries", breadcrumb: "Industries", icon: Globe2, title: "Where our engineering is put to work.", description: "Sector-aware system design, compliance awareness, and practical domain integration." }), _jsx("section", { className: "section", children: _jsx("div", { className: "shell grid gap-5 sm:grid-cols-2 lg:grid-cols-4", children: industries.map((ind, i) => (_jsx(Reveal, { delay: i * 0.04, children: _jsxs("div", { className: "card-interactive group h-full", children: [_jsx("div", { className: "icon-tile", children: _jsx(ind.icon, { className: "h-5 w-5" }) }), _jsx("h2", { className: "mt-4 font-semibold text-ink-900 dark:text-white", children: ind.name }), _jsx("p", { className: "mt-2 text-sm text-ink/70 dark:text-slate-400", children: ind.blurb })] }) }, ind.name))) }) })] }));
}
