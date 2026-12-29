import { WorkbenchBootstrapper } from "@app/workbench";

import "@common/ui/theme/_main.scss";

// a module joins the site by adding its bootstrapper here
await WorkbenchBootstrapper.start({ bootstrappers: [] });
