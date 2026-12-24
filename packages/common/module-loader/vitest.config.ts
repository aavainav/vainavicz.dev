import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

/** The workspace packages the loader reaches, mapped to their source, so its tests need no build first. */
const packageSources: Readonly<Record<string, string>> = {
    "@common/event-emitter": "../event-emitter/src/index.ts"
};

export default defineConfig({
    // the status service's @Singleton is a legacy decorator, which oxc takes only when told
    oxc: {
        decorator: { legacy: true }
    },
    resolve: {
        alias: Object.fromEntries(Object.entries(packageSources).map(([name, source]) => [name, fileURLToPath(new URL(source, import.meta.url))]))
    },
    test: {
        name: "@common/module-loader",
        environment: "node",
        // pinned, since the default glob would also scan `dist`
        include: ["test/**/*.test.ts"],
        // one environment per worker rather than per file; each file keeps a context of its own
        pool: "vmThreads",
        // a spy one test puts in place is taken out before the next
        restoreMocks: true,
        // as is a global one test stubs
        unstubGlobals: true
    }
});
