import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Link } from "react-router-dom";
import { FolderKanban, Sparkles, Layers, Globe2, ArrowUpRight } from "lucide-react";
import { Seo } from "@/components/common/Seo";
import { Reveal } from "@/components/animations/Reveal";
import { PageBanner } from "@/components/common/PageBanner";
const demos = [
    {
        title: "Enterprise RAG Knowledge Assistant",
        tag: "Demonstration Architecture",
        desc: "Retrieval-augmented chatbot grounded in company documentation with source citations, prompt-injection defense, and lead capture.",
        stack: ["React", "TypeScript", "Python", "Vector Search", "OpenAI"],
        icon: Sparkles,
    },
    {
        title: "Multi-Tenant Cloud Operations Portal",
        tag: "Demonstration Architecture",
        desc: "Role-based enterprise dashboard with audit trails, billing hooks, observability, and automated CI/CD pipelines.",
        stack: ["Next.js", "Node.js", "PostgreSQL", "Docker", "Kubernetes"],
        icon: Layers,
    },
    {
        title: "Headless Commerce & Integration Layer",
        tag: "Demonstration Architecture",
        desc: "High-performance storefront connected to ERP, CRM, and payment providers through resilient API adapters.",
        stack: ["React", "GraphQL", "Redis", "AWS"],
        icon: Globe2,
    },
];
export default function Portfolio() {
    return (_jsxs(_Fragment, { children: [_jsx(Seo, { title: "Portfolio \u2014 N TECH INFRA", description: "Selected demonstration projects and reference architectures.", path: "/portfolio" }), _jsx(PageBanner, { eyebrow: "Portfolio", breadcrumb: "Portfolio", icon: FolderKanban, title: "Selected work & reference architectures.", description: "Verified client case studies will be published as approved. Below are clearly labeled reference architectures demonstrating our engineering patterns." }), _jsxs("section", { className: "section", children: [_jsx("div", { className: "shell grid gap-6 lg:grid-cols-3", children: demos.map((d, i) => (_jsx(Reveal, { delay: i * 0.07, children: _jsxs("article", { className: "card-interactive flex h-full flex-col", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsx("div", { className: "icon-tile", children: _jsx(d.icon, { className: "h-5 w-5" }) }), _jsx("span", { className: "tag", children: d.tag })] }), _jsx("h2", { className: "mt-4 text-lg font-semibold text-ink-900 dark:text-white", children: d.title }), _jsx("p", { className: "mt-2 flex-1 text-sm text-ink/70 dark:text-slate-400", children: d.desc }), _jsx("div", { className: "mt-4 flex flex-wrap gap-1.5", children: d.stack.map((t) => (_jsx("span", { className: "tag-brand", children: t }, t))) })] }) }, d.title))) }), _jsx("div", { className: "shell mt-12", children: _jsxs("div", { className: "card flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "eyebrow", children: "Verified Case Studies" }), _jsx("h2", { className: "h3 mt-1", children: "Have a project to discuss?" })] }), _jsxs(Link, { to: "/contact", className: "btn-primary", children: ["Discuss your project ", _jsx(ArrowUpRight, { className: "h-4 w-4" })] })] }) })] })] }));
}
