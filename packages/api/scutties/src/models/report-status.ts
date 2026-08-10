export enum ReportStatus {
    /** The report has been delivered to the courts. */
    delivered = "DELIVERED",
    /** The report is pending a court pick up. */
    pending = "PENDING",
    /** The report is saved at SCUTTIES to prevent court pickup. */
    saved = "SAVED",
    /** The report has been voided. */
    voided = "VOIDED"
}

export interface IGetReportStatusResponse {
    /** The status of the report at SCUTTIES. */
    readonly reportStatus: ReportStatus;
    /** Any errors returned from calling the SCUTTIES service. */
    readonly error: string;
}

/** Defines the request model for the update status endpoint. */
export interface IUpdateReportStatusRequest {
    /** The unique identifier of the report that needs their status updated. */
    readonly uniqueIdentifier: string;
    /** The status to update the report to. */
    readonly reportStatus: ReportStatus;
}

/** Defines the response model for the update status endpoint. */
export interface IUpdateReportStatusResponse {
    /** The result of trying to update the status of the report at SCUTTIES. */
    readonly result: boolean;
    /** A list of messages returned from SCUTTIES while trying to update the status. */
    readonly messages: Array<string>;
}