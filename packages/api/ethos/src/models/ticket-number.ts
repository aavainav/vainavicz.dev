import { IFilterComposition } from "./filter";

/** An enum of different states of the ticket number. */
export enum TicketNumberState {
    assigned = "Assigned",
    deactivated = "Deactivated",
    dirty = "Dirty",
    fresh = "Fresh",
    leased = "Leased",
}

/** An enum of different ticket number types. */
export enum TicketNumberType {
    long = 1,
    utc = 2,
    warning = 3,
    dui = 4,
    boat = 5,
    parking = 6,
    tr100 = 7,
    chp215 = 8,
    tr135 = 9
}

/** An enum of different source number types. */
export enum TicketSourceType { 
    citation = 1,
    crash = 2,
    exchange = 3,
    generic = 4,
    tow = 5,
    fr10 = 9,
    dors = 10,
    trafficstop = 11
}

/** Defines the model for ticket number type info. */
export interface ITicketNumberTypeInfo {
    readonly id: number;
    readonly type: TicketNumberType;
}

/** Defines the model for ticket source type info. */
export interface ITicketSourceTypeInfo {
    readonly id: number;
    readonly type: TicketSourceType;
}

/** Defines a ticket number, used in reports as an identifier. */
export interface ITicketNumber {
    readonly id: number;
    readonly agencyOri: string;
    readonly created: string;
    readonly createByFullName: string;
    readonly isInfinite: boolean;
    readonly lastUpdated: string;
    readonly lastUpdatedByFullName: string;
    readonly number: string;
    readonly numberType: ITicketNumberTypeInfo;
    readonly prefix: string;
    readonly sourceType: ITicketSourceTypeInfo;
    readonly suffix: string;
}

/** Defines the payload model for the get ticket number list request. */
export interface IGetTicketNumberListRequestPayload {
    readonly pageNumber: number;
    readonly pageSize: number;
    readonly filter?: IFilterComposition;
}

/** Defines the payload model for the get ticket number list response. */
export interface IGetTicketNumberListResponsePayload {
    readonly data: Array<ITicketNumber>;
    readonly totalRecords: number;
}