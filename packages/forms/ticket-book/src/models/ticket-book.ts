export enum TicketBookType {
    Traffic,
    Dui,
    Warning
}

export interface ITicketNumber {
    readonly id: string;
    readonly prefix: string;
    readonly number: string;
    readonly formattedNumber: string;
    readonly expirationDate: string;
}

export interface ITicketBook {
    readonly type: TicketBookType;
    readonly ticketNumbers: Array<ITicketNumber>;

    readonly size: number;
    readonly threshold: number;
}

export default class TicketBook implements ITicketBook {
    readonly type: TicketBookType;
    readonly ticketNumbers: Array<ITicketNumber>;
    
    // TODO: Make these options configurable.
    // Default size of a ticket book is 25 tickets.
    readonly size: number = 25; 
    // Default threshold to trigger a refresh is 5 tickets remaining.
    readonly threshold: number = 5;

    constructor(type: TicketBookType = TicketBookType.Traffic, ticketNumbers: Array<ITicketNumber> = []) {
        this.type = type;
        this.ticketNumbers = ticketNumbers;
    }   
}