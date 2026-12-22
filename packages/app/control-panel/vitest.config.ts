import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

/** The workspace packages the control panel reaches, mapped to their source, so its tests need no build first. */
const packageSources: Readonly<Record<string, string>> = {
    "@common/testing": "../../common/testing/src/index.ts"
};

export default defineConfig({
    // the services' @Singleton and constructor parameter decorators are legacy decorators, which oxc takes only when told
    oxc: {
        decorator: { legacy: true }
    },
    resolve: {
        alias: Object.fromEntries(Object.entries(packageSources).map(([name, source]) => [name, fileURLToPath(new URL(source, import.meta.url))]))
    },
    test: {
        name: "@app/control-panel",
        environment: "jsdom",
        // pinned, since the default glob would also scan `dist`
        include: ["test/**/*.test.ts"],
        // one environment per worker rather than per file; each file keeps a context of its own
        pool: "vmThreads",
        // a spy one test puts in place is taken out before the next
        restoreMocks: true,
        // tells React it is under test, and takes down whatever a test mounted once it ends
        setupFiles: [fileURLToPath(new URL("../../common/testing/src/setup.ts", import.meta.url))],
        // as is a global one test stubs
        unstubGlobals: true
    }
});
