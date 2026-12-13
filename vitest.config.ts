import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";
export default defineConfig({
  resolve: {
    alias: {
      "@vyksa/ui": fileURLToPath(
        new URL("./packages/ui/src/index.tsx", import.meta.url),
      ),
    },
  },
});
