import { IAppPage } from "@app/workbench";

/** What vainavicz.dev's page shows. The sample is the web app's main.tsx, trimmed. */
export const page: IAppPage = {
    description: "This site, loaded into itself. The shell opens first, then this app joins it like any other.",
    facts: [
        { name: "Built with", value: "React, TypeScript and @shrub/core" },
        { link: "https://github.com/aavainav/vainavicz.dev", name: "Source", value: "aavainav/vainavicz.dev" }
    ],
    sample: {
        code: `import { DemoBootstrapper } from "@app/demo";
import { VainaviczDevBootstrapper } from "@app/vainavicz-dev";
import { WorkbenchBootstrapper } from "@app/workbench";

// an app joins the site by adding its bootstrapper here
await WorkbenchBootstrapper.start({ bootstrappers: [VainaviczDevBootstrapper, DemoBootstrapper] });`,
        file: "packages/web/src/main.tsx"
    }
};
