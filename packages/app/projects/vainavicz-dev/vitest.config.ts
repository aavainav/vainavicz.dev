import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

/** The workspace packages the project reaches, mapped to their source, so its tests need no build first. */
const packageSources: Readonly<Record<string, string>> = {
    "@app/devtools": "../../devtools/src/index.ts",
    "@app/workbench": "../../workbench/src/index.ts",
    "@areas/workspace": "../../areas/workspace/src/index.ts",
    "@common/event-emitter": "../../../common/event-emitter/src/index.ts",
    "@common/module-loader": "../../../common/module-loader/src/index.ts",
    "@common/react": "../../../common/react/src/index.ts",
    "@common/react-router": "../../../common/react-router/src/index.ts",
    "@common/testing": "../../../common/testing/src/index.ts",
    "@projects/atom-forms": "../atom-forms/src/index.ts",
    "@projects/atom-workbench": "../atom-workbench/src/index.ts",
    "@projects/records-bot": "../records-bot/src/index.ts",
    "@projects/shrub-core": "../shrub-core/src/index.ts"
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
        name: "@projects/vainavicz-dev",
        environment: "jsdom",
        // pinned, since the default glob would also scan `dist`
        include: ["test/**/*.test.ts"],
        // one environment per worker rather than per file; each file keeps a context of its own
        pool: "vmThreads",
        // a spy one test puts in place is taken out before the next
        restoreMocks: true,
        // tells React it is under test, and takes down whatever a test mounted once it ends
        setupFiles: [fileURLToPath(new URL("../../../common/testing/src/setup.ts", import.meta.url))],
        // as is a global one test stubs
        unstubGlobals: true
    }
});
