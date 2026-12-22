import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Users, Award, Compass } from "lucide-react";
import { Seo } from "@/components/common/Seo";
import { Reveal } from "@/components/animations/Reveal";
import { PageBanner } from "@/components/common/PageBanner";
const leaders = [
    {
        name: "RANJANA VISHVAKRAMA",
        role: "CEO",
        initials: "RV",
        bio: "Ranjana Vishvakrama leads N TECH INFRA as CEO, with a focus on engineering quality, architectural rigor, and long-term client relationships.",
    },
    {
        name: "KAVITA MANDLOI",
        role: "CO-FOUNDER",
        initials: "KM",
        bio: "Kavita Mandloi is Co-Founder of N TECH INFRA, contributing to the company's strategic direction, operational standards, and delivery governance.",
    },
];
export default function Leadership() {
    return (_jsxs(_Fragment, { children: [_jsx(Seo, { title: "Leadership \u2014 N TECH INFRA", description: "Meet the leadership of N TECH INFRA: CEO Ranjana Vishvakrama and Co-Founder Kavita Mandloi.", path: "/leadership" }), _jsx(PageBanner, { eyebrow: "Leadership", breadcrumb: "Leadership", icon: Users, title: "Leadership at N TECH INFRA", description: "N TECH INFRA is led by CEO Ranjana Vishvakrama and Co-Founder Kavita Mandloi, with a shared focus on engineering quality and client outcomes." }), _jsx("section", { className: "section", children: _jsx("div", { className: "shell grid gap-6 md:grid-cols-2", children: leaders.map((l, i) => (_jsx(Reveal, { delay: i * 0.08, children: _jsxs("article", { className: "card-interactive group flex h-full flex-col overflow-hidden", children: [_jsxs("div", { className: "flex items-center gap-5", children: [_jsx("div", { className: "grid h-24 w-24 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand to-cyan font-serif text-3xl text-white shadow-md", children: l.initials }), _jsxs("div", { children: [_jsx("span", { className: "tag-brand", children: l.role }), _jsx("h2", { className: "mt-2 text-xl font-bold tracking-tight text-ink-900 dark:text-white", children: l.name }), _jsxs("p", { className: "mt-1 flex items-center gap-1.5 text-xs text-ink/60 dark:text-slate-400", children: [_jsx(Award, { className: "h-3.5 w-3.5 text-brand" }), " Executive Leadership"] })] })] }), _jsx("p", { className: "mt-6 flex-1 text-sm leading-relaxed text-ink/80 dark:text-slate-300", children: l.bio }), _jsxs("div", { className: "mt-6 flex items-center gap-2 rounded-xl border border-[color:var(--line)] bg-surface-2/60 p-3 text-xs text-ink/65 dark:text-slate-400", children: [_jsx(Compass, { className: "h-4 w-4 shrink-0 text-brand" }), "Portrait photography will be added once authorized assets are supplied. Initials monogram is used as a placeholder."] })] }) }, l.name))) }) })] }));
}
