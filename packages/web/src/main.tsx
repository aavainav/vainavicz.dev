import { DemoBootstrapper } from "@app/demo";
import { VainaviczDevBootstrapper } from "@app/vainavicz-dev";
import { WorkbenchBootstrapper } from "@app/workbench";

import "@common/devtools/theme/_main.scss";
import "@common/ui/theme/_main.scss";

// an app joins the site by adding its bootstrapper here; the site shows the apps in this order, and opens with the first
await WorkbenchBootstrapper.start({ bootstrappers: [VainaviczDevBootstrapper, DemoBootstrapper] });
