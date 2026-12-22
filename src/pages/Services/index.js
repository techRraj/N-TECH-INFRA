import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Layers } from "lucide-react";
import { Seo } from "@/components/common/Seo";
import { Reveal } from "@/components/animations/Reveal";
import { PageBanner } from "@/components/common/PageBanner";
import { services, servicesByCategory } from "@/data/services";
import { getServiceIcon } from "@/components/common/ServiceIcons";
import { cn } from "@/utils/cn";
export default function ServicesIndex() {
    const grouped = [...servicesByCategory().entries()];
    const [activeCat, setActiveCat] = useState("All");
    const categories = ["All", ...grouped.map(([c]) => c)];
    const visibleServices = activeCat === "All" ? services : services.filter((s) => s.category === activeCat);
    return (_jsxs(_Fragment, { children: [_jsx(Seo, { title: "Services \u2014 N TECH INFRA", description: "Explore the full range of IT services offered by N TECH INFRA \u2014 from software development and AI to cloud, enterprise solutions, and consulting.", path: "/services" }), _jsx(PageBanner, { eyebrow: "Our Services", breadcrumb: "Services", icon: Layers, title: "Technology services built around real outcomes.", description: "Every engagement starts with understanding your problem. Explore our 26 specialized capabilities across 6 engineering categories.", stats: [
                    { label: "Services", value: "26" },
                    { label: "Categories", value: "6" },
                    { label: "Delivery", value: "End-to-End" },
                ] }), _jsx("section", { className: "section-tight", children: _jsxs("div", { className: "shell", children: [_jsx("div", { className: "flex flex-wrap gap-2", children: categories.map((cat) => (_jsx("button", { onClick: () => setActiveCat(cat), className: cn("rounded-full px-4 py-2 text-xs font-medium transition-all whitespace-nowrap", activeCat === cat
                                    ? "bg-brand text-white shadow-sm"
                                    : "border border-[color:var(--line-strong)] bg-[color:var(--surface)] text-ink/80 hover:border-brand/40 dark:text-slate-300"), children: cat }, cat))) }), _jsx("div", { className: "mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3", children: visibleServices.map((s, i) => {
                                const Icon = getServiceIcon(s.slug);
                                return (_jsx(Reveal, { delay: i * 0.03, children: _jsxs(Link, { to: `/services/${s.slug}`, className: "card-interactive group flex h-full flex-col", children: [_jsxs("div", { className: "flex items-start justify-between", children: [_jsx("div", { className: "icon-tile", children: _jsx(Icon, { className: "h-5 w-5" }) }), _jsx("span", { className: "tag", children: s.category })] }), _jsx("h2", { className: "mt-4 text-lg font-semibold text-ink-900 dark:text-white group-hover:text-brand transition-colors", children: s.title }), _jsx("p", { className: "mt-2 flex-1 text-sm text-ink/70 dark:text-slate-400", children: s.short }), _jsxs("span", { className: "mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand", children: ["Read more", " ", _jsx(ArrowUpRight, { className: "h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" })] })] }) }, s.slug));
                            }) })] }) })] }));
}
