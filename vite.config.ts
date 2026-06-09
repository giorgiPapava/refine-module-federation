import { federation } from "@module-federation/vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";
import moduleFederationConfig from "./module-federation.config";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), federation(moduleFederationConfig)],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
