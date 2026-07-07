import { AgencyBootstrapper } from "@support/agency";
import { CodeListBootstrapper } from "@support/code-list";
import { OverviewBootstrapper } from "@support/overview";
import { QueueBootstrapper } from "@support/queue";
import { ReportBootstrapper } from "@support/report";
import { TicketNumberBootstrapper } from "@support/ticket-number";
import { UserBootstrapper } from "@support/user";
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