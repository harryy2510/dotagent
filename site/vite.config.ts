import { defineConfig } from "vite-plus";
import { fileURLToPath } from "node:url";
import { siteContent } from "./site-content.ts";

const page = (name: string) => fileURLToPath(new URL(name, import.meta.url));

export default defineConfig({
  plugins: [siteContent()],
  // An unknown address is "not found". The default answers it with the home page.
  appType: "mpa",
  build: { rolldownOptions: { input: [page("index.html"), page("404.html")] } },
  fmt: {
    ignorePatterns: ["dist/**", ".library/**", "node_modules/**"],
  },
  lint: {
    ignorePatterns: ["dist/**", ".library/**"],
    options: { typeAware: true, typeCheck: true },
  },
  test: {
    // The installer tests start real processes, and macOS vets every new executable for a second or more.
    testTimeout: 30_000,
    include: ["tests/**/*.test.ts", "delivery.test.ts"],
  },
  staged: {
    "*.{ts,css,html,json,md,yml}": "vp check --fix",
  },
});
