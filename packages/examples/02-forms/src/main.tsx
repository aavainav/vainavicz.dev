import { ReportViewerBootstrapper } from "@forms/report-viewer";
import { S438CitationFormBootstrapper } from "@forms/s438";

import { bootstrapper as ExampleDataBootstrapper } from "./example-data-module";

import "@forms/core/theme/_main.scss";

// Entry point and startup for the report viewer react app. Better place to do this?
await ReportViewerBootstrapper.start({
    bootstrappers: [
        ExampleDataBootstrapper,
        S438CitationFormBootstrapper
    ],
    settings: {}
});