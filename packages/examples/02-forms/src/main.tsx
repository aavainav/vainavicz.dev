import { ReportViewerBootstrapper } from "@forms/report-viewer";
import { S438CitationFormBootstrapper } from "@forms/s438";

// Entry point and startup for the workbench react app. Better place to do this?
await ReportViewerBootstrapper.start({ 
    bootstrappers: [
        S438CitationFormBootstrapper
    ], 
    settings: {} 
});