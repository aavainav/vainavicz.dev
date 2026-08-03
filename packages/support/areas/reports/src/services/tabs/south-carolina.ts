import { IGetReportStatusResponse } from "@api/scutties";
import { createService, Singleton } from "@shrub/core";
import { IGetReportStatusResult, IScuttiesClientService } from "@support/workbench";

export const ISouthCarolinaTabService = createService<ISouthCarolinaTabService>("area-report-south-carolina-tab-service");

export interface ISouthCarolinaTabService {
    /** Gets the report status from the SCUTTIES (SC DMV) system. */
    getReportStatus(uniqueIdentifier: string): Promise<any>;
}

@Singleton
export class SouthCarolinaTabService implements ISouthCarolinaTabService {
    constructor(
        @IScuttiesClientService private readonly scuttiesClientService: IScuttiesClientService) {

    }

    getReportStatus(uniqueIdentifier: string): Promise<IGetReportStatusResult<IGetReportStatusResponse>> {
        return this.scuttiesClientService.getReportStatus(uniqueIdentifier);
    }
}