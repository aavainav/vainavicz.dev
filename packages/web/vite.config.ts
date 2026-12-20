import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
    plugins: [react()],
    // kept clear of atom.workbench (3001) and atom.forms (3002), so all three can run at once
    server: {
        port: 3003,
        strictPort: true
    }
});
