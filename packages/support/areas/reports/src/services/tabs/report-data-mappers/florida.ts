import { notAvailableError, ReportDataMapper } from "./types";

/** Florida report data mapping isn't implemented yet. */
export const mapFloridaReportData: ReportDataMapper = () => ({ success: false, errors: [notAvailableError] });
