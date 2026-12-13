import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
export default defineConfig(({ command }) => ({
  plugins: [react()],
  // Keep assets relative so hash routes work under the GitHub Pages project path.
  base: "./",
  build: {
    rollupOptions: {
      output: {
        // Keep the two independent component runtimes cacheable across playground edits.
        manualChunks(id) {
          if (id.includes("/node_modules/@base-ui/")) return "base-ui";
          if (
            /node_modules\/(react-aria|react-stately|@react-aria|@react-stately|@internationalized)/.test(
              id,
            )
          )
            return "calendar";
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id))
            return "react";
        },
      },
    },
  },
  resolve: {
    alias:
      command === "serve"
        ? [
            {
              find: /^@vyksa\/ui$/,
              replacement: fileURLToPath(
                new URL("../../packages/ui/src/index.tsx", import.meta.url),
              ),
            },
            {
              find: "@vyksa/ui/styles.css",
              replacement: fileURLToPath(
                new URL("../../packages/ui/src/tokens.css", import.meta.url),
              ),
            },
          ]
        : [],
  },
}));
