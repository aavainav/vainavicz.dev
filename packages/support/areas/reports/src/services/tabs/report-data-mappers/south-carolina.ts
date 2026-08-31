import { IFormInstance } from "@api/ethos";
import { createParser } from "@common/zod";
import { IReportViewerData } from "@forms/core";
import { s438CitationSchema, S438CitationForm } from "@support/workbench";

import { ErrorLevel } from "../tab";
import { notAvailableError, ReportDataMapper } from "./types";
import { mapToCitation } from "../../../utils";

/** Maps a South Carolina report into the form catalog's data shape; only citation reports (S438) are supported today. */
export const mapSouthCarolinaReportData: ReportDataMapper = (report: IFormInstance) => {
    if (!report.formType.toLowerCase().includes("citation")) {
        return { success: false, errors: [notAvailableError] };
    }

    const parser = createParser<S438CitationForm>(s438CitationSchema);
    const parseResult = parser.parse(report.serializedData!);

    if (!parseResult.success) {
        return {
            success: false,
            errors: parseResult.error.issues.map(issue => ({
                title: issue.path.toString(),
                message: issue.message,
                errorLevel: ErrorLevel.error
            }))
        };
    }

    return { success: true, data: mapToCitation(report, parseResult.data) as unknown as IReportViewerData };
};
