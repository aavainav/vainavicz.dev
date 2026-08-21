import { IAdditionalInfo } from "./additional-info";
import { IAttachment } from "./attachment";
import { ReportStatus } from "./report-status";
import { IUser } from "./user";

/** The get form instance request payload model. */
export interface IGetFormInstanceRequestPayload {
    readonly id?: number;
    readonly formId?: number;
    readonly includeAttachments: boolean;
    readonly configurationId?: number;
    readonly formUniqueIdentifier?: string;
}

/** The get form instance response payload model. */
export interface IGetFormInstanceResponsePayload {
    /** A collection of attachments for the report. */
    readonly attachments: Array<IAttachment>;
    /** The form instance. */
    readonly formInstance: IFormInstance;
}

/** Defines the model for a form instance. */
export interface IFormInstance {
    readonly additionalInfo: IAdditionalInfo;
    /** The ORI of the agency. */
    readonly agencyOri: string;
    readonly assignedReviewUser: IUser;
    readonly authorGroupId: number;
    readonly authorUser: IUser;
    /** The date and time when the form instance was created. */
    readonly created: string;
    readonly createdByUser: IUser;
    /** The form configuration id. */
    readonly formConfigurationId: number;
    /** The type of the form. */
    readonly formType: string;
    /** The id of the form instance. */
    readonly id: number;
    readonly inboxId: string;
    readonly inboxName: string;
    /** Indicates if the form instance is a supplement. */
    readonly isSupplement: boolean;
    /** The date and time when the form instance was last updated. */
    readonly lastUpdated: string;
    /** The id of the user who last updated the form instance. */
    readonly lastUpdatedByUser: IUser;
    readonly reviewerUser: IUser;
    readonly reviewerUserId: number;
    readonly serializedData?: string;
    readonly serverMetadata: any;  
    /** The status of the form instance. */
    readonly status: ReportStatus;
    readonly uniqueIdentifier: string;
    readonly version: number;
    readonly wfInboxId: string;
}

/** Defines the query params for rebuilding the search index. */
export interface IRebuildReportSearchIndexQueryParameters {
    readonly deleteIndex: boolean;
    readonly startReportId: number,
    // The 'D' in id is capitalized in ethos.
    readonly endReportID: number;
}