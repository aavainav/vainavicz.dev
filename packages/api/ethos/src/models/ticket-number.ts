export enum TicketNumberState {
    assigned = "Assigned",
    deactivated = "Deactivated",
    dirty = "Dirty",
    fresh = "Fresh",
    leased = "Leased",
}

export enum TicketNumberType { }

export enum TicketSourceType { }

export interface ITicketNumber {
    readonly id: number;
    readonly agencyOri: string;
    readonly prefix: string;
    readonly number: string;
    readonly suffix: string;
}