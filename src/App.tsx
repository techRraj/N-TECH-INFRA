import { Suspense } from "react";
import { useRoutes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { routes } from "@/routes";

const queryClient = new QueryClient();

function PageFallback() {
  return (
    <div className="grid min-h-[40vh] place-items-center">
      <span className="font-mono text-xs uppercase tracking-wider text-ink/50">Loading…</span>
    </div>
  );
}

export default function App() {
  const element = useRoutes(routes);
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <Suspense fallback={<PageFallback />}>{element}</Suspense>
      </QueryClientProvider>
    </HelmetProvider>
  );
}