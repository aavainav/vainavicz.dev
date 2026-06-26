import { defineConfig } from "vite";
import dts from "vite-plugin-dts";

export default defineConfig({
    plugins: [
        dts({
            insertTypesEntry: true
        })
    ],
    build: {
        lib: {
            entry: "src/index.ts",
            name: "common.react",
            fileName: "index",
            formats: ["es", "umd"],
        },
        rollupOptions: {
            external: ["react", "react-router"],
            output: {
                globals: {
                    react: "React",
                    "react-router": "ReactRouter"
                }
            }
        }
    }
});