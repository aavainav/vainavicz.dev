import { WorkbenchBootstrapper } from "@forms/workbench";
import { PublicContactOrWarningFormBootstrapper } from "@forms/public-contact-or-warning";
import { S438CitationFormBootstrapper } from "@forms/s438";

import { bootstrapper as ExampleDataBootstrapper } from "./example-data-module";

// Entry point and startup for the report viewer react app. Better place to do this?
await WorkbenchBootstrapper.start({
    bootstrappers: [
        ExampleDataBootstrapper,
        PublicContactOrWarningFormBootstrapper,
        S438CitationFormBootstrapper,
    ],
    settings: {
        "report-viewer": {
            isReadOnly: false
        }
    }
});