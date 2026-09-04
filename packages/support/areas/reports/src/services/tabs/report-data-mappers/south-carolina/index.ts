import { IFormInstance } from "@api/ethos";

import { DataMapper, IDataMapper } from "../data-mapper";
import { PublicContactOrWarningDataMapper } from "./public-contact-or-warning-data-mapper";
import { S438CitationDataMapper } from "./s438-citation-data-mapper";
import { ReportDataMapResult } from "../types";

/**
 * Maps a South Carolina report into the form catalog's data shape. The report announces which form it is
 * through its form type: a citation resolves to the S438 form and a warning to the Form 432 public
 * contact/warning record.
 */
export class SouthCarolinaDataMapper extends DataMapper implements IDataMapper {
    private readonly publicContactOrWarningDataMapper = new PublicContactOrWarningDataMapper();
    private readonly s438CitationDataMapper = new S438CitationDataMapper();

    map(report: IFormInstance): ReportDataMapResult {
        const formType = report.formType.toLowerCase();

        // a warning is serialized as a citation, so a form type naming both is a warning.
        if (formType.includes("warning")) {
            return this.publicContactOrWarningDataMapper.map(report);
        }

        if (formType.includes("citation")) {
            return this.s438CitationDataMapper.map(report);
        }

        return this.notAvailable();
    }
}

export * from "./public-contact-or-warning-data-mapper";
export * from "./s438-citation-data-mapper";
