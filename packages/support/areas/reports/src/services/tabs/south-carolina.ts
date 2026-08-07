import { IGetReportStatusResponse } from "@api/scutties";
import { createService, Singleton } from "@shrub/core";
import { IGetReportStatusResult, IScuttiesClientService } from "@support/workbench";

import { SouthCarolinaTabModel } from "../../models";
import { ICreateModelResult, ITabService, TabErrorLevel } from "./tab";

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
        const emptyModel = SouthCarolinaTabModel.create();
        const response = await this.getReportStatus(uniqueIdentifier);
        
        if (!response.success) {
            return { 
                success: false, 
                model: emptyModel, 
                errors: [
                    {
                        title: "Error",
                        message: response.error ?? "There was an issue fetching the report status from scutties. Please try again later.",
                        errorLevel: TabErrorLevel.error
                    }
                ] 
            };
        }

        if (!response.result?.reportStatus) {
            return { 
                success: false, 
                model: emptyModel, 
                errors: [
                    {
                        title: "Error",
                        message: response.error ?? "There was an issue determining the status of the report at scutties. Please try again later.",
                        errorLevel: TabErrorLevel.error
                    }
                ] 
            };
        }

        const model = SouthCarolinaTabModel.create({ status: response.result?.reportStatus });

        return { success: true, model: model };
    }

    async getReportStatus(uniqueIdentifier: string): Promise<IGetReportStatusResult<IGetReportStatusResponse>> {
        return this.scuttiesClientService.getReportStatus(uniqueIdentifier);
    }
}