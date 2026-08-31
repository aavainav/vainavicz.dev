import { mapFloridaReportData } from "./florida";
import { mapIllinoisReportData } from "./illinois";
import { mapOklahomaReportData } from "./oklahoma";
import { mapSouthCarolinaReportData } from "./south-carolina";
import { ReportDataMapper } from "./types";

/** The report data mappers registered for each supported state, keyed by lowercase state abbreviation. */
export const reportDataMappers: Record<string, ReportDataMapper> = {
    fl: mapFloridaReportData,
    il: mapIllinoisReportData,
    ok: mapOklahomaReportData,
    sc: mapSouthCarolinaReportData
};

export * from "./types";
