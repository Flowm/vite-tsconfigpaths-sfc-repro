import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [vue()],
  resolve: {
    // The bug: this fails to resolve `@/*` when the importer is an SFC
    // virtual module. Swapping to `alias: { "@": ... }` makes it pass.
    tsconfigPaths: true,
  },
});
