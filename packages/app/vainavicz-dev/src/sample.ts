/** The code the app's page shows: the web app's main.tsx, trimmed. */
export const sample = `import { DemoBootstrapper } from "@app/demo";
import { VainaviczDevBootstrapper } from "@app/vainavicz-dev";
import { WorkbenchBootstrapper } from "@app/workbench";

// an app joins the site by adding its bootstrapper here
await WorkbenchBootstrapper.start({ bootstrappers: [VainaviczDevBootstrapper, DemoBootstrapper] });`;
