export interface IReportHistory {
    /** The user who performed the action. */
    readonly userName: string;
    /** The officer id of the user. */
    readonly officerId: string;
    /** The current workflow inbox of this action. */
    readonly inboxName: string;
    /** The action that was performed. */
    readonly actionPerformed: string;
    /** The date this entry was logged. */
    readonly logDate: string;
    /** An indicator for an error. */
    readonly hasError: boolean;
}