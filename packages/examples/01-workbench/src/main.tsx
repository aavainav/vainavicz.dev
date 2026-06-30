import { WorkbenchBootstrapper } from "@support/workbench";

import "@core/ui/theme/scss/_app.scss";

// Entry point and startup for the workbench react app.
await WorkbenchBootstrapper.start({ bootstrappers: [], settings: {} });