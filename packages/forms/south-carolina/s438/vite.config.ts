import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import dts from "vite-plugin-dts";

export default defineConfig({
  plugins: [
    vue(),
    dts({ insertTypesEntry: true })
  ],
  build: {
    lib: {
      entry: "src/index.ts",
      name: "sc/s-438",
      fileName: "index",
      formats: ["es", "umd"],
    },
    rollupOptions: {
      external: ["vue", "pinia", "vue-router"],
      output: {
        globals: {
          pinia: "Pinia",
          vue: "Vue",
          "vue-router": "VueRouter"
        }
      }
    }
  }
});