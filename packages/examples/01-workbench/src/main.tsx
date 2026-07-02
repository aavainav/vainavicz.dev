import { EthosBootstrapper } from "@support/ethos";
import { SouthCarolinaBootstrapper } from "@support/south-carolina";
import { WorkbenchBootstrapper } from "@support/workbench";

import "@common/ui/theme/scss/_app.scss";

// Entry point and startup for the workbench react app. Better place to do this?
await WorkbenchBootstrapper.start({ 
    bootstrappers: [
        EthosBootstrapper,
        SouthCarolinaBootstrapper
    ], 
    settings: {} 
});