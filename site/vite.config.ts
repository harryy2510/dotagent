import { defineConfig } from "vite-plus";
import { siteContent } from "./site-content.ts";

export default defineConfig({
  plugins: [siteContent()],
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
