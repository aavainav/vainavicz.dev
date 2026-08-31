import { notAvailableError, ReportDataMapper } from "./types";

/** Illinois report data mapping isn't implemented yet. */
export const mapIllinoisReportData: ReportDataMapper = () => ({ success: false, errors: [notAvailableError] });
