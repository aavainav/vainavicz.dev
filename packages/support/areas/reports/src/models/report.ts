import { IFormInstance, IReportHistory } from "@api/ethos";

/** The report statuses. This is based on form statuses in ethos. */
export enum ReportStatus {
    draft = 0,
    inProgress = 1,
    approved = 2,
    rejected = 3,
    accepted = 4,
    inReview = 7,
    archived = 9,
    supplemented = 10,
    voided = 11,
    issued = 12,
    pending_notes = 13
}

/** The interface for a report extends the ethos form instance data model. */
export interface IReport extends IFormInstance {
    readonly historyEntries: Array<IReportHistory>;
}