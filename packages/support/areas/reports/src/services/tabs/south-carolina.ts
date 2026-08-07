import { IGetReportStatusResponse } from "@api/scutties";
import { createService, Singleton } from "@shrub/core";
import { IGetReportStatusResult, IScuttiesClientService } from "@support/workbench";

import { SouthCarolinaTabModel } from "../../models";
import { ICreateModelResult, ITabService } from "./tab";

export const ISouthCarolinaTabService = createService<ISouthCarolinaTabService>("area-report-south-carolina-tab-service");

export interface ISouthCarolinaTabService extends ITabService<SouthCarolinaTabModel> {
    /** Gets the report status from the SCUTTIES (SC DMV) system. */
    getReportStatus(uniqueIdentifier: string): Promise<IGetReportStatusResult<IGetReportStatusResponse>>;
}

@Singleton
export class SouthCarolinaTabService implements ISouthCarolinaTabService {
    constructor(
        @IScuttiesClientService private readonly scuttiesClientService: IScuttiesClientService) {

    }

    async createModel(uniqueIdentifier: string): Promise<ICreateModelResult<SouthCarolinaTabModel>> {
        // TODO: This is so we don't have to do nullable chaining on every call to the model.
        // Better way to handle?
        const emptyModel = SouthCarolinaTabModel.create();
        const response = await this.getReportStatus(uniqueIdentifier);
        
        if (!response.success) {
            return { success: false, model: emptyModel, errors: [response.error ?? "There was an issue fetching the report status from the DMV. Please try again later."] };
        }

        if (!response.result?.reportStatus) {
            return { success: false, model: emptyModel, errors: ["There was an issue fetching the report status from the DMV. Please try again later."] };
        }

        const model = SouthCarolinaTabModel.create({ status: response.result?.reportStatus });

        return { success: true, model: model };
    }

    async getReportStatus(uniqueIdentifier: string): Promise<IGetReportStatusResult<IGetReportStatusResponse>> {
        return this.scuttiesClientService.getReportStatus(uniqueIdentifier);
    }
}