import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
    resolve: {
        // the packages the tests reach run from their source, so they need no build first
        alias: {
            "@common/event-emitter": fileURLToPath(new URL("../event-emitter/src/index.ts", import.meta.url)),
            "@common/testing": fileURLToPath(new URL("../testing/src/index.ts", import.meta.url))
        }
    },
    test: {
        name: "@common/react",
        environment: "jsdom",
        // pinned, since the default glob would also scan `dist`
        include: ["test/**/*.test.ts"],
        // one environment per worker rather than per file; each file keeps a context of its own
        pool: "vmThreads",
        // a spy one test puts in place is taken out before the next
        restoreMocks: true,
        // tells React it is under test, and takes down whatever a test mounted once it ends
        setupFiles: [fileURLToPath(new URL("../testing/src/setup.ts", import.meta.url))],
        // as is a global one test stubs
        unstubGlobals: true
    }
});
