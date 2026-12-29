import { VainaviczDevBootstrapper } from "@app/vainavicz-dev";
import { WorkbenchBootstrapper } from "@app/workbench";

import "@common/devtools/theme/_main.scss";
import "@common/ui/theme/_main.scss";

// an app joins the site by adding its bootstrapper here
await WorkbenchBootstrapper.start({ bootstrappers: [VainaviczDevBootstrapper] });
