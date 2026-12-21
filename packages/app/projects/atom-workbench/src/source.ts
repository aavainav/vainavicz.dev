/** The text of `atom-workbench/main.tsx`, the file the workspace shows for atom.workbench: the app starting its workbench with every area's bootstrapper. */
export const source = `import { AgencyBootstrapper } from "@areas/agencies";
import { CodeListBootstrapper } from "@areas/code-lists";
import { DataEntryBootstrapper } from "@areas/data-entry";
import { FormConfigurationBootstrapper } from "@areas/form-configurations";
import { S438CitationFormBootstrapper } from "@forms/s438";
import { LoginBootstrapper } from "@app/login";
import { LogoutBootstrapper } from "@app/logout";
import { OverviewBootstrapper } from "@areas/overview";
import { PrintingBootstrapper } from "@forms/printing";
import { PublicContactOrWarningFormBootstrapper } from "@forms/public-contact-or-warning";
import { QueueBootstrapper } from "@areas/queues";
import { ReportBootstrapper } from "@areas/reports";
import { TicketNumberBootstrapper } from "@areas/ticket-numbers";
import { UserBootstrapper } from "@areas/users";
import { WorkbenchBootstrapper } from "@app/workbench";

import "@common/ui/theme/scss/_app.scss";

// each area of the app joins it by adding its bootstrapper here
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
});`;
