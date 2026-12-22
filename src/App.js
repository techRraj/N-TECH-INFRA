import { jsx as _jsx } from "react/jsx-runtime";
import { Suspense } from "react";
import { useRoutes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { routes } from "@/routes";
const queryClient = new QueryClient();
function PageFallback() {
    return (_jsx("div", { className: "grid min-h-[40vh] place-items-center", children: _jsx("span", { className: "font-mono text-xs uppercase tracking-wider text-ink/50", children: "Loading\u2026" }) }));
}
export default function App() {
    const element = useRoutes(routes);
    return (_jsx(HelmetProvider, { children: _jsx(QueryClientProvider, { client: queryClient, children: _jsx(Suspense, { fallback: _jsx(PageFallback, {}), children: element }) }) }));
}
