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
    readonly expirationDate: Date;
}

export interface ITicketBook {
    readonly type: TicketBookType;
    readonly ticketNumbers: Array<ITicketNumber>;
}

export default class TicketBook implements ITicketBook {
    readonly type: TicketBookType;
    readonly ticketNumbers: Array<ITicketNumber>;

    constructor(type: TicketBookType = TicketBookType.Traffic, ticketNumbers: Array<ITicketNumber> = []) {
        this.type = type;
        this.ticketNumbers = ticketNumbers;
    }   
}