import { ReportStatus } from "./report-status";
import { IUser } from "./user";

/** Defines the model for a form instance. */
export interface IFormInstance {
    readonly additionalInfo: any;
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
    readonly serializedDate: string;
    readonly serverMetadata: any;  
    /** The status of the form instance. */
    readonly status: ReportStatus;
    readonly uniqueIdentifier: string;
    readonly version: number;
    readonly wfInboxId: string;
}