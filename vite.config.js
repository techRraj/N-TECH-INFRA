import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "motion",
              test: /[\\/]node_modules[\\/](motion|gsap)[\\/]/,
              priority: 20,
            },
            {
              name: "chatbot",
              test: /[\\/]src[\\/]components[\\/]chatbot[\\/]/,
              priority: 10,
            },
            {
              name: "vendor",
              test: /[\\/]node_modules[\\/]/,
              priority: 5,
            },
          ],
        },
      },
    },
  },
});