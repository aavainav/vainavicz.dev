import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
    plugins: [react()],
    // kept clear of atom.workbench (3001), atom.forms (3002) and vainavicz.dev (3003), so all four can run at once
    server: {
        port: 3004,
        strictPort: true
    }
});
