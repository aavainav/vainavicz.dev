export enum TicketNumberType {
    Traffic,
    Dui,
    Warning
}

export interface ITicketNumber {
    readonly type: TicketNumberType;
    readonly prefix: string;
    readonly number: string;
    readonly formattedNumber: string;
    readonly expirationDate: string;
}

export interface ITicketBookEntry {
    readonly numbers: Array<ITicketNumber>;
    readonly size: number;
    readonly threshold: number;
}

export interface ITicketBookOptions {
    readonly size?: number;
    readonly threshold?: number;
}

export interface ITicketBook {
    readonly ticketNumbers: Map<TicketNumberType, Array<ITicketNumber>>;

    isBelowThreshold(type: TicketNumberType): boolean;
}

/**
 * Represents a collection of ticket numbers organized by type, with configurable size and threshold limits.
 * 
 * The `TicketBook` class provides functionality to manage ticket numbers, check their counts against a threshold,
 * and ensure proper organization by ticket number type.
 * 
 * @implements ITicketBook
 * 
 * @example
 * ```typescript
 * const ticketBook = new TicketBook({ size: 50, threshold: 10 });
 * ticketBook.ticketNumbers.set(TicketNumberType.Traffic, []);
 * 
 * const isBelowThreshold = ticketBook.isBelowThreshold(TicketNumberType.Traffic);
 * console.log(isBelowThreshold); // true
 * ```
 */
export class TicketBook implements ITicketBook {
    readonly ticketNumbers: Map<TicketNumberType, Array<ITicketNumber>> = new Map<TicketNumberType, Array<ITicketNumber>>();

    readonly size: number;
    readonly threshold: number;

    /**
     * Creates an instance of the TicketBook class.
     *
     * @param options - The configuration options for the ticket book.
     * @param options.size - The size of the ticket book. Defaults to 25 if not provided.
     * @param options.threshold - The threshold value for the ticket book. Defaults to 5 if not provided.
     */
    constructor(options: ITicketBookOptions) {
        this.size = options.size ?? 25;
        this.threshold = options.threshold ?? 5;
    }

    /**
     * Determines if the number of ticket numbers for a given type is below the defined threshold.
     *
     * @param type - The type of ticket numbers to check.
     * @returns `true` if the number of ticket numbers for the specified type is below the threshold, otherwise `false`.
     * @throws {Error} If no ticket numbers are found for the specified type.
     */
    public isBelowThreshold(type: TicketNumberType): boolean {
        const numbers = this.ticketNumbers.get(type);
        if (!numbers) {
            throw new Error(`No ticket numbers found for type: ${TicketNumberType[type]}`);
        }

        return numbers.length < this.threshold;
    }
}