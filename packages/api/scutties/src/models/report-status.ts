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
    /** The status of the report at SCUTTies. */
    readonly reportStatus: ReportStatus;
    /** Any errors returned from calling the SCUTTIES service. */
    readonly error: string;
}