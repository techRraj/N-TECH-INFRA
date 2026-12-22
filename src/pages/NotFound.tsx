import { Link } from "react-router-dom";
import { AlertTriangle } from "lucide-react";
import { Seo } from "@/components/common/Seo";

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found — N TECH INFRA" description="The page you requested could not be found." />
      <section className="relative overflow-hidden hero-mesh border-b border-[color:var(--line)]">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
        <div className="shell grid min-h-[65vh] place-items-center py-24 text-center relative">
          <div className="max-w-md">
            <div className="icon-tile-lg mx-auto">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <p className="eyebrow-pill mt-5">404 Error</p>
            <h1 className="h1 mt-4">Page not found</h1>
            <p className="lede mt-3">
              The page you were looking for doesn&apos;t exist or has moved.
            </p>
            <Link to="/" className="btn-primary mt-8">
              Return home
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}