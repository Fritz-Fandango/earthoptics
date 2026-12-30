import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  // Keep the variable names used by existing .env files and deployments.
  // Anything with this prefix is embedded in the public bundle.
  envPrefix: "REACT_APP_",
  server: { port: 3000 },
  preview: { port: 3000 },
  build: { outDir: "build" },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/setupTests.js",
  },
});
