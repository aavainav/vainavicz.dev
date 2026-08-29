import { ReportViewerBootstrapper } from "@forms/report-viewer";
import { S438CitationFormBootstrapper } from "@forms/s438";

import "bootstrap/dist/css/bootstrap.css";

// Entry point and startup for the report viewer react app. Better place to do this?
await ReportViewerBootstrapper.start({ 
    bootstrappers: [
        S438CitationFormBootstrapper
    ], 
    settings: {} 
});