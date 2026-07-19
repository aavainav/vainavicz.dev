import { IReportHistory, IUser } from "@api/ethos";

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

/** The interface for a report. Based on the form instance data model. */
export interface IReport {
    readonly id: string;
    /** The id of the report. */
    readonly reportId: number;
    /** The unique identifier of the report. */
    readonly uniqueIdentifier: string;
    /** The form configuration ID. */
    readonly configurationId: number;
    /** The form type of the report. */
    readonly type: string;
    /** The agency ORI of the report. */
    readonly agencyOri: string;
    /** The version of the report. */
    readonly version: number;
    /** The status of the report. */
    readonly status: ReportStatus;
    /** The author ID of the report. */
    readonly authorId: number;
    /** Whether the report is a supplement. */
    readonly isSupplement: boolean;
    /** The parent instance ID of the report, if applicable. */
    readonly parentInstanceId?: number;
    /** The ID of the report in ElasticSearch. Usually the same as the unique identifier. */
    //readonly elasticSearchId: string;
    /** Additional information about the report. TODO: Define a more specific type for the additional info. */
    readonly additionalInfo: any;
    /** Server metadata for the report. TODO: Define a more specific type for the server metadata. */
    readonly serverMetadata: any;
    /** The data associated with the report. TODO: Define a more specific type for the data. */
    readonly data: any;
    /** The date and time the report was created. */
    readonly created: string;
    /** The ID of the user who created the report. */
    readonly createdBy: IUser;
    /** The date and time the report was last updated. */
    readonly lastUpdated: string;
    /** The ID of the user who last updated the report. */
    readonly lastUpdatedBy: IUser;
    /** A collection of report history entries where each entry is an action performed on the report. */
    readonly historyEntries: Array<IReportHistory>;
}