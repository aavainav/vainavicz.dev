import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Names a lazy chunk after the workspace package it comes from and the file it starts at (`atom-forms-module`,
 * `atom-forms-preview`, `workspace-project`), since Vite would name it after the file alone and every area's are
 * `module` and `index`. A chunk from a dependency is named after its package (`sucrase`), and one from anywhere else
 * keeps Vite's own name.
 */
function nameChunk(facadeModuleId: string | null): string {
    const id = facadeModuleId?.replaceAll("\\", "/") ?? "";
    if (id.includes("/node_modules/")) {
        const [scope, name] = id.split("/node_modules/").pop()!.split("/");
        return scope.startsWith("@") ? `${scope.slice(1)}-${name}` : scope;
    }

    const match = /\/packages\/(?:[^/]+\/)*([^/]+)\/dist\/(.+)\.js$/.exec(id);
    if (!match) {
        return "[name]";
    }

    // a folder's index is named after the folder: components/index.js is `components`
    const [, packageName, file] = match;
    const part = file.replace(/\/index$/, "").split("/").pop();

    return part === packageName ? packageName : `${packageName}-${part}`;
}

export default defineConfig({
    build: {
        rolldownOptions: {
            output: {
                chunkFileNames: chunk => `assets/${nameChunk(chunk.facadeModuleId)}-[hash].js`
            }
        }
    },
    plugins: [react()],
    // kept clear of atom.workbench (3001) and atom.forms (3002), so all three can run at once
    server: {
        port: 3003,
        strictPort: true
    }
});
