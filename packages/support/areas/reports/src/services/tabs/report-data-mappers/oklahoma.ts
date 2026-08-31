import { notAvailableError, ReportDataMapper } from "./types";

/** Oklahoma report data mapping isn't implemented yet. */
export const mapOklahomaReportData: ReportDataMapper = () => ({ success: false, errors: [notAvailableError] });
