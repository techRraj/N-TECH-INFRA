import { lazy } from "react";
import { RouteObject } from "react-router-dom";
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
const BlogDetail = lazy(() => import("@/pages/BlogDetail"));
export const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/about", element: <About /> },
      { path: "/leadership", element: <Leadership /> },
      { path: "/services", element: <Services /> },
      { path: "/services/:slug", element: <ServiceDetail /> },
      { path: "/solutions", element: <Solutions /> },
      { path: "/industries", element: <Industries /> },
      { path: "/technologies", element: <Technologies /> },
      { path: "/portfolio", element: <Portfolio /> },
      { path: "/careers", element: <Careers /> },
      { path: "/blog", element: <Blog /> },
      { path: "/blog/:slug", element: <BlogDetail /> },
      { path: "/contact", element: <Contact /> },
      { path: "/get-quote", element: <GetQuote /> },
      { path: "/faq", element: <FAQ /> },
      { path: "/privacy-policy", element: <PrivacyPolicy /> },
      { path: "/terms-and-conditions", element: <Terms /> },
      { path: "*", element: <NotFound /> },
    ],
  },
];