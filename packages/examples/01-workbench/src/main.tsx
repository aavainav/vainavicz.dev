import { OverviewBootstrapper } from "@support/overview";
import { ReportBootstrapper } from "@support/report";
import { WorkbenchBootstrapper } from "@support/workbench";

import "@common/ui/theme/scss/_app.scss";

// Entry point and startup for the workbench react app. Better place to do this?
await WorkbenchBootstrapper.start({ 
    bootstrappers: [
        OverviewBootstrapper,
        ReportBootstrapper
    ], 
    settings: {} 
});