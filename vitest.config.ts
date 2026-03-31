import { defineConfig } from "vitest/config";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      "~": path.join(repoRoot, "src"),
    },
  },
  test: {
    testTimeout: 120000,
    hookTimeout: 120000,
    include: ["test/**/*.test.ts"],
    setupFiles: ["test/setup.ts"],
  },
});
