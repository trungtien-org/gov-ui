import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const base = process.env.VITE_BASE_PATH || "/";

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@trungtien-org/gov-ui/icons": path.resolve(__dirname, "../../packages/ui/src/icons/index.ts"),
      "@trungtien-org/gov-ui": path.resolve(__dirname, "../../packages/ui/src/index.ts"),
    },
  },
  server: {
    port: 5175,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/react-dom") || id.includes("node_modules/react/")) {
            return "react-vendor";
          }
          if (id.includes("node_modules/@base-ui")) {
            return "base-ui";
          }
          if (id.includes("/packages/ui/src/icons/")) {
            return "gov-icons";
          }
          if (id.includes("/packages/ui/src/blocks/template-")) {
            return "gov-templates";
          }
          if (id.includes("/packages/ui/src/blocks/studio-")) {
            return "gov-studios";
          }
          if (id.includes("/packages/ui/src/blocks/")) {
            return "gov-blocks";
          }
          if (id.includes("/packages/ui/src/components/")) {
            return "gov-components";
          }
          if (id.includes("/packages/ui/src/")) {
            return "gov-core";
          }
          return undefined;
        },
      },
    },
  },
});
