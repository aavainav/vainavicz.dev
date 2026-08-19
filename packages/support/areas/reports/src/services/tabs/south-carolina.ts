import { IGetReportStatusResponse, ReportStatus } from "@api/scutties";
import { createService, Singleton } from "@shrub/core";
import { IGetReportStatusResult, IScuttiesClientService, IUpdateReportStatusResult } from "@support/workbench";

import { SouthCarolinaFormType, SouthCarolinaTabModel } from "../../models";
import { INavTabService } from "../nav-tab";
import { ICreateModelResult, ITabService, ErrorLevel } from "./tab";
import { Mutable } from "../../utils/mutable";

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
    private readonly _model: SouthCarolinaTabModel;

    constructor(
        @INavTabService private readonly navTabService: INavTabService,
        @IScuttiesClientService private readonly scuttiesClientService: IScuttiesClientService) {
    }

    get model(): SouthCarolinaTabModel {
        return this._model;
    }

    async createModel(): Promise<ICreateModelResult> {
        const report = this.navTabService.report;
        // This is needed so that if there is an error the tab doesn't break.
        (<Mutable<SouthCarolinaTabModel>>this._model) = SouthCarolinaTabModel.create();

        const type = report.formType.toLowerCase() ?? "";
        const formType: SouthCarolinaFormType = type.includes("citation") 
            ? "citation" 
            : type.includes("crash")
                ? "crash" 
                : "crash";

        if (formType === "crash") {
            return { 
                success: false,
                errors: [
                    {
                        title: "Error",
                        message: "The South Carolina tab is only available to citation reports currently.",
                        errorLevel: ErrorLevel.error
                    }
                ] 
            };
        }

        const response = await this.getReportStatus(report.uniqueIdentifier);
        
        if (!response.success) {
            return { 
                success: false,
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
                errors: [
                    {
                        title: "Error",
                        message: response.error ?? "There was an issue determining the status of the report at scutties. Please try again later.",
                        errorLevel: ErrorLevel.error
                    }
                ] 
            };
        }

        (<Mutable<SouthCarolinaTabModel>>this._model) = SouthCarolinaTabModel.create({ 
            formType: formType, 
            status: response.result?.reportStatus 
        });

        return { success: true };
    }

    async getReportStatus(uniqueIdentifier: string): Promise<IGetReportStatusResult<IGetReportStatusResponse>> {
        return this.scuttiesClientService.getReportStatus(uniqueIdentifier);
    }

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

    setModel(model: SouthCarolinaTabModel) {
        (<Mutable<SouthCarolinaTabModel>>this._model) = model;
    }

    toReportStatus(value: string): ReportStatus | undefined {
        const foundKey = Object.keys(ReportStatus).find(key => ReportStatus[key as keyof typeof ReportStatus] === value);

        return foundKey ? ReportStatus[foundKey as keyof typeof ReportStatus] : undefined;
    }

    async updateReportStatus(uniqueIdentifier: string, reportStatus: ReportStatus): Promise<IUpdateReportStatusResult> {
        return this.scuttiesClientService.updateReportStatus(uniqueIdentifier, reportStatus);
    }
}