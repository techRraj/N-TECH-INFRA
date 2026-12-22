import { jsx as _jsx } from "react/jsx-runtime";
import { lazy } from "react";
import { Layout } from "@/components/layout/Layout";
const Home = lazy(() => import("@/pages/Home"));
const About = lazy(() => import("@/pages/About"));
const Leadership = lazy(() => import("@/pages/Leadership"));
const Services = lazy(() => import("@/pages/Services"));
const ServiceDetail = lazy(() => import("@/pages/Services/ServiceDetail"));
const Solutions = lazy(() => import("@/pages/Solutions"));
const Industries = lazy(() => import("@/pages/Industries"));
const Technologies = lazy(() => import("@/pages/Technologies"));
const Portfolio = lazy(() => import("@/pages/Portfolio"));
const Careers = lazy(() => import("@/pages/Careers"));
const Blog = lazy(() => import("@/pages/Blog"));
const Contact = lazy(() => import("@/pages/Contact"));
const GetQuote = lazy(() => import("@/pages/GetQuote"));
const FAQ = lazy(() => import("@/pages/FAQ"));
const PrivacyPolicy = lazy(() => import("@/pages/Legal/PrivacyPolicy"));
const Terms = lazy(() => import("@/pages/Legal/Terms"));
const NotFound = lazy(() => import("@/pages/NotFound"));
export const routes = [
    {
        element: _jsx(Layout, {}),
        children: [
            { path: "/", element: _jsx(Home, {}) },
            { path: "/about", element: _jsx(About, {}) },
            { path: "/leadership", element: _jsx(Leadership, {}) },
            { path: "/services", element: _jsx(Services, {}) },
            { path: "/services/:slug", element: _jsx(ServiceDetail, {}) },
            { path: "/solutions", element: _jsx(Solutions, {}) },
            { path: "/industries", element: _jsx(Industries, {}) },
            { path: "/technologies", element: _jsx(Technologies, {}) },
            { path: "/portfolio", element: _jsx(Portfolio, {}) },
            { path: "/careers", element: _jsx(Careers, {}) },
            { path: "/blog", element: _jsx(Blog, {}) },
            { path: "/contact", element: _jsx(Contact, {}) },
            { path: "/get-quote", element: _jsx(GetQuote, {}) },
            { path: "/faq", element: _jsx(FAQ, {}) },
            { path: "/privacy-policy", element: _jsx(PrivacyPolicy, {}) },
            { path: "/terms-and-conditions", element: _jsx(Terms, {}) },
            { path: "*", element: _jsx(NotFound, {}) },
        ],
    },
];
