import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

import dts from "vite-plugin-dts";
import libCss from "vite-plugin-libcss";

export default defineConfig({
    plugins: [
        vue(),
        dts({ insertTypesEntry: true }),
        libCss()
    ],
    build: {
        lib: {
            entry: "src/index.ts",
            name: "form-ticket-book",
            fileName: "index",
            formats: ["es", "umd"],
        },
        rollupOptions: {
            external: ["vue", "pinia"],
            output: {
                globals: {
                    pinia: "Pinia",
                    vue: "Vue"
                }
            }
        }
    }
});