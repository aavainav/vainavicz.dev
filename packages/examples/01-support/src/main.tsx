import { AgencyBootstrapper } from "@areas/agencies";
import { CodeListBootstrapper } from "@areas/code-lists";
import { DataEntryBootstrapper } from "@areas/data-entry";
import { FormConfigurationBootstrapper } from "@areas/form-configurations";
import { S438CitationFormBootstrapper } from "@forms/s438";
import { LoginBootstrapper } from "@support/login";
import { LogoutBootstrapper } from "@support/logout";
import { OverviewBootstrapper } from "@areas/overview";
import { PrintingBootstrapper } from "@forms/printing";
import { PublicContactOrWarningFormBootstrapper } from "@forms/public-contact-or-warning";
import { QueueBootstrapper } from "@areas/queues";
import { ReportBootstrapper } from "@areas/reports";
import { TicketNumberBootstrapper } from "@areas/ticket-numbers";
import { UserBootstrapper } from "@areas/users";
import { WorkbenchBootstrapper } from "@support/workbench";

import "@common/ui/theme/scss/_app.scss";

// Entry point and startup for the workbench react app. Better place to do this?
await WorkbenchBootstrapper.start({ 
    bootstrappers: [
        AgencyBootstrapper,
        CodeListBootstrapper,
        DataEntryBootstrapper,
        FormConfigurationBootstrapper,
        LoginBootstrapper,
        LogoutBootstrapper,
        OverviewBootstrapper,
        PrintingBootstrapper,
        PublicContactOrWarningFormBootstrapper,
        QueueBootstrapper,
        ReportBootstrapper,
        S438CitationFormBootstrapper,
        TicketNumberBootstrapper,
        UserBootstrapper
    ], 
    settings: {} 
});