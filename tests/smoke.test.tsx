import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Home from "@/pages/Home";

describe("Homepage", () => {
  it("renders the hero headline", () => {
    const qc = new QueryClient();
    render(
      <HelmetProvider>
        <QueryClientProvider client={qc}>
          <MemoryRouter>
            <Home />
          </MemoryRouter>
        </QueryClientProvider>
      </HelmetProvider>
    );
    expect(
      screen.getByRole("heading", { level: 1, name: /engineering digital solutions/i })
    ).toBeInTheDocument();
  });
});