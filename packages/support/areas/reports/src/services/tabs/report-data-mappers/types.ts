import { IFormInstance } from "@api/ethos";
import { IReportViewerData } from "@forms/core";

import { ErrorLevel, ITabError } from "../tab";

/** The report could not be mapped; `errors` describes what went wrong or why the report type isn't supported yet. */
export interface IReportDataMapError {
    readonly success: false;
    readonly errors: Array<ITabError>;
}

/** The report was successfully mapped into the shape the form catalog needs to resolve and populate a form for it. */
export interface IReportDataMapSuccess {
    readonly success: true;
    readonly data: IReportViewerData;
}

export type ReportDataMapResult = IReportDataMapSuccess | IReportDataMapError;

/** Maps a report's raw serialized data into the shape the form catalog needs to resolve and populate a form for it. */
export type ReportDataMapper = (report: IFormInstance) => ReportDataMapResult | Promise<ReportDataMapResult>;

/** The shared "unsupported report type" error returned by mappers (and the report viewer tab itself) for reports the catalog has no form for yet. */
export const notAvailableError: ITabError = {
    title: "Not Available",
    message: "Report Viewer isn't available for this report type yet.",
    errorLevel: ErrorLevel.info
};
