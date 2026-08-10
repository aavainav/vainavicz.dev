import { IGetReportStatusResponse, ReportStatus } from "@api/scutties";
import { createService, Singleton } from "@shrub/core";
import { IGetReportStatusResult, IScuttiesClientService, IUpdateReportStatusResult } from "@support/workbench";

import { SouthCarolinaTabModel } from "../../models";
import { ICreateModelResult, ITabService, ErrorLevel } from "./tab";

export const ISouthCarolinaTabService = createService<ISouthCarolinaTabService>("area-report-south-carolina-tab-service");

export interface ISouthCarolinaTabService extends ITabService<SouthCarolinaTabModel> {
    /** Gets the report status from the SCUTTIES (SC DMV) system. */
    getReportStatus: (uniqueIdentifier: string) => Promise<IGetReportStatusResult<IGetReportStatusResponse>>;
    /** Gets a collection of report statuses. */
    getReportStatuses: () => Promise<Array<IReportStatusOption>>;
    /** Returns the report status from the passed in string value. */
    toReportStatus: (value: string) => ReportStatus | undefined;
    /** Updates the report status of the specified report unique identifier. */
    updateReportStatus: (uniqueIdentifier: string, reportStatus: ReportStatus) => Promise<IUpdateReportStatusResult>;
}

/** Defines the model for the report status options. */
export interface IReportStatusOption {
    readonly title: string;
    readonly subtitle?: string;
    readonly value: {
        readonly name: string;
        readonly value: ReportStatus;
    }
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
                        errorLevel: ErrorLevel.error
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
                        errorLevel: ErrorLevel.error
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

    // TODO: Add a return type to this.
    async getReportStatuses(): Promise<Array<IReportStatusOption>> {
        return [
            { 
                title: "PENDING", 
                subtitle: "A report that is pending a court pickup",
                value: { 
                    name: "PENDING", 
                    value: ReportStatus.pending 
                }
            },
            { 
                title: "SAVED",
                subtitle: "A report that is saved at SCUTTIES to prevent a court pickup", 
                value: { 
                    name: "SAVED", 
                    value: ReportStatus.saved 
                }
            },
            { 
                title: "VOIDED", 
                subtitle: "A report that has been voided", 
                value: { 
                    name: "VOIDED", 
                    value: ReportStatus.voided 
                }
            }
        ];
    }

    toReportStatus(value: string): ReportStatus | undefined {
        const matchingKey = Object.keys(ReportStatus).find(
            key => ReportStatus[key as keyof typeof ReportStatus] === value
        );

        return matchingKey ? ReportStatus[matchingKey as keyof typeof ReportStatus] : undefined;
    }

    async updateReportStatus(uniqueIdentifier: string, reportStatus: ReportStatus): Promise<IUpdateReportStatusResult> {
        return this.scuttiesClientService.updateReportStatus(uniqueIdentifier, reportStatus);
    }
}