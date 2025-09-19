import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: "src/index.ts", // or your main entry file
      name: "Workbench",
      fileName: "index",
      formats: ["es", "umd"],
    }
  }
});