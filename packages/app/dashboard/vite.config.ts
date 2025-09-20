import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import dts from "vite-plugin-dts";

export default defineConfig({
  plugins: [vue(), dts()],
  build: {
    lib: {
      entry: "src/index.ts", // or your main entry file
      name: "Dashboard",
      fileName: "index",
      formats: ["es", "umd"],
    }
  }
});