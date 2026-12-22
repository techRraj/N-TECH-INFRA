import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Link } from "react-router-dom";
import { AlertTriangle } from "lucide-react";
import { Seo } from "@/components/common/Seo";
export default function NotFound() {
    return (_jsxs(_Fragment, { children: [_jsx(Seo, { title: "Page not found \u2014 N TECH INFRA", description: "The page you requested could not be found." }), _jsxs("section", { className: "relative overflow-hidden hero-mesh border-b border-[color:var(--line)]", children: [_jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute inset-0 bg-grid opacity-60" }), _jsx("div", { className: "shell grid min-h-[65vh] place-items-center py-24 text-center relative", children: _jsxs("div", { className: "max-w-md", children: [_jsx("div", { className: "icon-tile-lg mx-auto", children: _jsx(AlertTriangle, { className: "h-6 w-6" }) }), _jsx("p", { className: "eyebrow-pill mt-5", children: "404 Error" }), _jsx("h1", { className: "h1 mt-4", children: "Page not found" }), _jsx("p", { className: "lede mt-3", children: "The page you were looking for doesn't exist or has moved." }), _jsx(Link, { to: "/", className: "btn-primary mt-8", children: "Return home" })] }) })] })] }));
}
