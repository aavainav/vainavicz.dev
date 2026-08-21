/** Defines the find a report search request payload model. */
export interface IFindAReportSearchRequestPayload {
    /** The date of the incident. */
    readonly dateOfIncident?: string;
    /** The driver first name. */
    readonly driverFirstName?: string;
    /** The driver last name. */
    readonly driverLastName?: string; 
    /** The incident location city. */
    readonly incidentCity?: string;
    /** The incident location county. */
    readonly incidentCounty?: string;
    /** The incident location street. */
    readonly incidentStreet?: string;
    /** An indicator to return the results of only locked reports. */
    readonly onlyShowLockedReports: boolean;
    /** The state specific report identifier, e.g. a ticket number, violation number, collision number etc. */
    readonly reportIdentifier?: string;
    /** The search mode. Default to strict. */
    readonly searchMode: "strict";
}

/** Defines the find a report search response payload model. */
export interface IFindAReportSearchResponsePayload {
    /** The search results. */
    readonly data:Array<ISearchReport>;
    /** Indicates if there are more records available. */
    readonly hasMoreRecords: boolean;
}

/** Defines the model for a searched report. */
export interface ISearchReport {
    /** The author of the report. */
    readonly author: string;
    /** The date of the incident. */
    readonly dateOfIncident: string;
    /** The form associated with the report. */
    readonly form: string;
    /** The ID of the form. */
    readonly formId: string;
    /** The instance ID of the form. */
    readonly formInstanceId: number;
    /** The type of the form. */
    readonly formType: string;
    /** The street where the incident occurred. */
    readonly incidentStreet: string;
    /** The city where the incident occurred. */
    readonly incidentCity: string;
    /** The county where the incident occurred. */
    readonly incidentCounty: string;
    /** The state where the incident occurred. */
    readonly incidentState: string;
    /** Indicates if the report is a supplement. */
    readonly isSupplement: boolean;
    /** The identifier of the linked report. */
    readonly linkReportIdentifier: string;
    /** The identifier of the report. */
    readonly reportIdentifier: string;
    /** The status of the report. */
    readonly status: string;
}