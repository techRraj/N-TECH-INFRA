import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Link } from "react-router-dom";
import { Briefcase, ArrowRight } from "lucide-react";
import { Seo } from "@/components/common/Seo";
import { PageBanner } from "@/components/common/PageBanner";
export default function Careers() {
    return (_jsxs(_Fragment, { children: [_jsx(Seo, { title: "Careers \u2014 N TECH INFRA", description: "Careers at N TECH INFRA.", path: "/careers" }), _jsx(PageBanner, { eyebrow: "Careers", breadcrumb: "Careers", icon: Briefcase, title: "Join a team that values clarity and craft.", description: "We don't have verified open roles listed yet. If you'd like to be considered for future openings, reach out via the contact page with your background." }), _jsx("section", { className: "section", children: _jsx("div", { className: "shell max-w-3xl", children: _jsxs("div", { className: "card text-center", children: [_jsx("p", { className: "eyebrow", children: "General Career Enquiry" }), _jsx("h2", { className: "h3 mt-2", children: "Interested in working with N TECH INFRA?" }), _jsx("p", { className: "mt-2 text-sm text-slate-600 dark:text-slate-400", children: "Send us a message through the contact form describing your engineering or design background." }), _jsxs(Link, { to: "/contact", className: "btn-primary mt-6", children: ["Contact us ", _jsx(ArrowRight, { className: "h-4 w-4" })] })] }) }) })] }));
}
