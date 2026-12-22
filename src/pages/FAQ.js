import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Seo } from "@/components/common/Seo";
import { services } from "@/data/services";
const general = [
    { q: "How do engagements usually start?", a: "A short discovery call, followed by a written scope and phased plan." },
    { q: "Do you work with existing codebases?", a: "Yes — we audit first and improve incrementally rather than rewriting by default." },
    { q: "How is pricing structured?", a: "Pricing is scoped per engagement. Use the Get Quote page for a tailored estimate." },
    { q: "How is my data handled?", a: "See the privacy policy. Leads are stored in a private Google Sheet owned by N TECH INFRA." },
];
export default function FAQ() {
    const serviceFaqs = services.flatMap((s) => s.faqs.map((f) => ({ q: `${s.title}: ${f.q}`, a: f.a })));
    return (_jsxs(_Fragment, { children: [_jsx(Seo, { title: "FAQs \u2014 N TECH INFRA", description: "Frequently asked questions.", path: "/faq" }), _jsxs("section", { className: "shell max-w-3xl py-16", children: [_jsx("p", { className: "eyebrow", children: "FAQ" }), _jsx("h1", { className: "h1 mt-3", children: "Frequently asked questions" }), _jsx("h2", { className: "h3 mt-12", children: "General" }), _jsx("div", { className: "mt-4 divide-y divide-[color:var(--line)] rounded-2xl border border-[color:var(--line)] bg-white dark:bg-navy", children: general.map((f) => (_jsxs("details", { className: "group px-5 py-4", children: [_jsxs("summary", { className: "flex cursor-pointer items-center justify-between text-sm font-medium text-ink-900 dark:text-white", children: [f.q, _jsx("span", { className: "text-brand group-open:rotate-45", children: "+" })] }), _jsx("p", { className: "mt-2 text-sm text-ink/70 dark:text-slate-400", children: f.a })] }, f.q))) }), _jsx("h2", { className: "h3 mt-12", children: "Service-specific" }), _jsx("div", { className: "mt-4 divide-y divide-[color:var(--line)] rounded-2xl border border-[color:var(--line)] bg-white dark:bg-navy", children: serviceFaqs.map((f) => (_jsxs("details", { className: "group px-5 py-4", children: [_jsxs("summary", { className: "flex cursor-pointer items-center justify-between text-sm font-medium text-ink-900 dark:text-white", children: [f.q, _jsx("span", { className: "text-brand group-open:rotate-45", children: "+" })] }), _jsx("p", { className: "mt-2 text-sm text-ink/70 dark:text-slate-400", children: f.a })] }, f.q))) })] })] }));
}
