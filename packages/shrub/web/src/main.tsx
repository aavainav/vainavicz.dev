import { WorkbenchBootstrapper } from "@shrub-app/workbench";

import "@shrub-app/ui/theme/_main.scss";

// a module joins the site by adding its bootstrapper here
await WorkbenchBootstrapper.start({ bootstrappers: [] });
