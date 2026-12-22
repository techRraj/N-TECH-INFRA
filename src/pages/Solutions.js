import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Link } from "react-router-dom";
import { Layers, ArrowUpRight } from "lucide-react";
import { Seo } from "@/components/common/Seo";
import { Reveal } from "@/components/animations/Reveal";
import { PageBanner } from "@/components/common/PageBanner";
import { services } from "@/data/services";
import { getServiceIcon } from "@/components/common/ServiceIcons";
const solutionThemes = [
    {
        title: "Digital Commerce",
        blurb: "Storefronts, marketplaces, and checkout experiences engineered for speed and conversion.",
        slugs: ["ecommerce-development", "web-development", "api-integration"],
    },
    {
        title: "Intelligent Operations",
        blurb: "AI-assisted workflows, analytics, and BI layers that surface real signals.",
        slugs: ["ai-automation", "data-analytics", "business-intelligence"],
    },
    {
        title: "Cloud & Platform Modernization",
        blurb: "Cloud migration, DevOps, and reliability engineering for scale.",
        slugs: ["cloud-computing", "devops", "digital-transformation"],
    },
    {
        title: "Customer Experience Systems",
        blurb: "CRM, portals, and support tooling connected to your core systems.",
        slugs: ["crm-solutions", "custom-software", "ui-ux-design"],
    },
];
export default function Solutions() {
    return (_jsxs(_Fragment, { children: [_jsx(Seo, { title: "Solutions \u2014 N TECH INFRA", description: "Business-focused solutions from N TECH INFRA.", path: "/solutions" }), _jsx(PageBanner, { eyebrow: "Solutions", breadcrumb: "Solutions", icon: Layers, title: "Solutions shaped around business problems.", description: "Combining our core service capabilities into cohesive architectures tailored to operational goals." }), _jsx("section", { className: "section", children: _jsx("div", { className: "shell grid gap-6 md:grid-cols-2", children: solutionThemes.map((t, i) => (_jsx(Reveal, { delay: i * 0.06, children: _jsxs("div", { className: "card-interactive h-full", children: [_jsxs("span", { className: "tag-brand", children: ["Solution Blueprint 0", i + 1] }), _jsx("h2", { className: "h3 mt-3", children: t.title }), _jsx("p", { className: "mt-2 text-ink/70 dark:text-slate-400", children: t.blurb }), _jsx("ul", { className: "mt-5 space-y-2 border-t border-[color:var(--line)] pt-4", children: t.slugs.map((slug) => {
                                        const s = services.find((x) => x.slug === slug);
                                        if (!s)
                                            return null;
                                        const Icon = getServiceIcon(s.slug);
                                        return (_jsx("li", { children: _jsxs(Link, { to: `/services/${slug}`, className: "flex items-center justify-between rounded-lg px-2.5 py-2 text-sm font-medium text-ink-900 dark:text-slate-200 hover:bg-brand/[0.06] hover:text-brand transition-colors", children: [_jsxs("span", { className: "flex items-center gap-2.5", children: [_jsx(Icon, { className: "h-4 w-4 text-brand" }), s.title] }), _jsx(ArrowUpRight, { className: "h-3.5 w-3.5" })] }) }, slug));
                                    }) })] }) }, t.title))) }) })] }));
}
