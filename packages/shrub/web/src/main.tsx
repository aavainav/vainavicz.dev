import { WorkbenchBootstrapper } from "@shrub-app/workbench";

// a module joins the site by adding its bootstrapper here
await WorkbenchBootstrapper.start({ bootstrappers: [] });
