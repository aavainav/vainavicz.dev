import { IForm } from "@forms/core";
import { createOptions } from "@shrub/core";

export const IReportViewerOptions = createOptions<IReportViewerOptions>("report-viewer-module-options", {
});

/** Defines the minimum shape of report data needed to resolve and render a form via the form catalog; additional form-specific fields are expected but are not modeled here. */
export interface IReportViewerData extends IForm {
    readonly [key: string]: unknown;
}

/** Defines the options for the report viewer. */
export interface IReportViewerOptions {
    /** Optional report data to load and render at startup, resolved against the form catalog by name and version. */
    readonly data?: IReportViewerData;
}
