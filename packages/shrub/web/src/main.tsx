import { WorkbenchBootstrapper } from "@shrub-app/workbench";

import { trials } from "./trials";

import "@shrub-app/ui/theme/_main.scss";

// a module joins the site by adding its bootstrapper here, in place of the trials
await WorkbenchBootstrapper.start({ bootstrappers: trials });
