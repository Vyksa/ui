import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: "src/index.tsx",
      formats: ["es"],
      fileName: "index",
      cssFileName: "styles",
    },
    rollupOptions: {
      external: (id) =>
        /^(react($|\/)|react-dom|@base-ui|react-aria-components|@internationalized|lucide-react)/.test(
          id,
        ),
    },
  },
});
