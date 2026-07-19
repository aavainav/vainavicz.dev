import { IEthosResponse } from "@api/ethos";
import { Transient } from "@shrub/core";

import { SouthCarolinaStatus } from "../../models";

export interface ISouthCarolinaClientService {
    /** Gets the report status at SCUTTIES. */
    getReportStatus(id: string): Promise<IEthosResponse<IGetReportStatusResponse>>;
    /** Update the report status at SCUTTIES with the passed in status. */
    updateReportStatus(id: string, status: SouthCarolinaStatus): Promise<IEthosResponse<IUpdateReportStatusResponse>>;
}

export interface IUpdateReportStatusResponse {
    /** Indicates whether updating was successful or not. */
    readonly result: boolean;
    /** A list of messages returned if the update was unsuccessful. */
    readonly messages?: Array<string>;
}

export interface IGetReportStatusResponse {
    /** The status of the report at SCUTTIES. NOTE: we are calling the ethos backend to get the status from SCUTTIES. Ethos returns a string. */
    readonly status: string;
}

@Transient
export class SouthCarolinaClientService implements ISouthCarolinaClientService {
    public async getReportStatus(id: string): Promise<IEthosResponse<IGetReportStatusResponse>> {
        throw new Error("Method not implemented.");
    }
    
    public async updateReportStatus(id: string, status: SouthCarolinaStatus): Promise<IEthosResponse<IUpdateReportStatusResponse>> {
        throw new Error("Method not implemented.");
    }
}