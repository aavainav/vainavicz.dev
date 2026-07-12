import { AgencyBootstrapper } from "@areas/agency";
import { CodeListBootstrapper } from "@areas/code-list";
import { OverviewBootstrapper } from "@areas/overview";
import { QueueBootstrapper } from "@areas/queue";
import { ReportBootstrapper } from "@areas/report";
import { TicketNumberBootstrapper } from "@areas/ticket-number";
import { UserBootstrapper } from "@areas/user";
import { WorkbenchBootstrapper } from "@support/workbench";

import "@common/ui/theme/scss/_app.scss";

// Entry point and startup for the workbench react app. Better place to do this?
await WorkbenchBootstrapper.start({ 
    bootstrappers: [
        AgencyBootstrapper,
        CodeListBootstrapper,
        OverviewBootstrapper,
        QueueBootstrapper,
        ReportBootstrapper,
        TicketNumberBootstrapper,
        UserBootstrapper
    ], 
    settings: {} 
});