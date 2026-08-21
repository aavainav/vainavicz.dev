/** Defines the get report history request payload model. */
export interface IGetReportHistoryRequestPayload {
    readonly formInstanceId: number;
    readonly externalInstanceId?: string;
    readonly userId?: number;
    readonly searchText?: string;
    readonly skip?: number;
    readonly take?: number;
    readonly showErrors: boolean;
}

/** Defines the get report history response payload model. */
export interface IGetReportHistoryResponsePayload {
    /** The total count of history logs. */
    readonly totalCount: number;
    /** A collection of report history logs. */
    readonly reportHistories: Array<IReportHistory>;
}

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