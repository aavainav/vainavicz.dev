import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    envDir: "config",
    // Bootstrap 5.3’s Sass still uses older patterns that newer Sass versions warn about, but they are not fatal. 
    // Silencing those specific deprecation categories removes the noise while keeping the build working.
    css: {
        preprocessorOptions: {
            scss: {
                silenceDeprecations: [
                    "import",
                    "global-builtin",
                    "color-functions",
                    "if-function"
                ]
            }
        }
    },
    // The server configuration is set to run on port 3001. This is required in order for api calls to work properly.
    // The ethos api is configured to only allow requests from localhost:3001, so the dev server must run on that port.
    server: {
        port: 3001,
        strictPort: true, 
    },
    test: {
        globals: true,
        environment: "jsdom",
        setupFiles: "./src/test/setup.ts",
    },
});
