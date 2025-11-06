export enum TicketNumberType {
    traffic,
    dui,
    warning
}

export interface ITicketNumber {
    readonly prefix: string;
    readonly number: string;
    readonly formattedNumber: string;
    readonly expirationDate: string;
}

export interface ITicketNumberSet {
    readonly numbers: Array<ITicketNumber>;
    readonly size: number;
    readonly threshold: number;
}

export interface ITicketBookOptions {
    // The ticket book options can be extended in the future as needed.
}

export interface ITicketBook {
    readonly ticketNumbers: Map<TicketNumberType, ITicketNumberSet>;

    getNextNumber(type: TicketNumberType): ITicketNumber;
    getTicketNumberSetByType(type: TicketNumberType): ITicketNumberSet;
    getTicketNumberTypes(): TicketNumberType[];
    addTicketNumber(type: TicketNumberType, ticketNumber: ITicketNumber): void;
    isBelowThreshold(type: TicketNumberType): boolean;
}

/**
 * Represents a collection of ticket numbers organized by type, with configurable size and threshold limits.
 * 
 * The `TicketBook` class provides functionality to manage ticket numbers, check their count against a threshold,
 * and ensure proper organization by ticket number type.
 * 
 * @implements ITicketBook 
 */
export class TicketBook implements ITicketBook {
    readonly ticketNumbers: Map<TicketNumberType, ITicketNumberSet>;
    readonly options: ITicketBookOptions;

    /**
     * Constructs a new instance of the TicketBook class.
     *
     * @param existingNumbers - An optional map of ticket numbers, where the key is of type `TicketNumberType`
     * and the value is an `ITicketNumberSet`. If not provided, a new map will be created.
     * @param options - Optional configuration options for the ticket book. If not provided,
     * default options will be used.
     */
    constructor(existingNumbers?: Map<TicketNumberType, ITicketNumberSet>, options?: ITicketBookOptions) {
        this.ticketNumbers = this.initialize(existingNumbers);
        this.options = options ?? this.getDefaultOptions();
    }

    /**
     * Retrieves the next ticket number of the specified type.
     *
     * @param type - The type of ticket number to retrieve.
     * @returns The next ticket number of the specified type.
     */
    public getNextNumber(type: TicketNumberType): ITicketNumber {
        const ticketNumberSet = this.getTicketNumberSetByType(type);
        return ticketNumberSet.numbers[0];
    }

    /**
     * Retrieves the ticket number set associated with the specified ticket number type.
     *
     * @param type - The type of ticket number to retrieve the set for.
     * @returns The ticket number set corresponding to the specified type.
     * @throws {Error} If no ticket number set is found for the given type.
     */
    public getTicketNumberSetByType(type: TicketNumberType): ITicketNumberSet {
        const ticketNumberSet = this.ticketNumbers.get(type);
        if (!ticketNumberSet) {
            throw new Error(`No ticket number set found for type: ${TicketNumberType[type]}`);
        }

        return ticketNumberSet;
    }

    /**
     * Retrieves the list of ticket number types available in the ticket book.
     *
     * @returns {TicketNumberType[]} An array of ticket number types.
     */
    public getTicketNumberTypes(): TicketNumberType[] {
        return Array.from(this.ticketNumbers.keys());
    }

    /**
     * Adds a ticket number to the specified ticket number set.
     *
     * @param type - The type of the ticket number set to which the ticket number should be added.
     *               This is represented by the `TicketNumberType` enum.
     * @param ticketNumber - The ticket number to be added, adhering to the `ITicketNumber` interface.
     * 
     * @throws {Error} If no ticket number set is found for the specified type.
     */
    public addTicketNumber(type: TicketNumberType, ticketNumber: ITicketNumber): void {
        const ticketNumberSet = this.getTicketNumberSetByType(type);

        ticketNumberSet.numbers.push(ticketNumber);
    }

    /**
     * Determines if the number of ticket numbers for a given type is below the defined threshold.
     *
     * @param type - The type of ticket numbers to check.
     * @returns `true` if the number of ticket numbers for the specified type is below the threshold, otherwise `false`.
     * @throws {Error} If no ticket numbers are found for the specified type.
     */
    public isBelowThreshold(type: TicketNumberType): boolean {
        const ticketNumberSet = this.getTicketNumberSetByType(type);

        return ticketNumberSet.numbers.length < ticketNumberSet.threshold;
    }

    private initialize(existingNumbers?: Map<TicketNumberType, ITicketNumberSet>): Map<TicketNumberType, ITicketNumberSet> {
        if (existingNumbers) return existingNumbers;

        // TODO: Validate if threshold is larger than size for existing numbers.

        // TODO: Make these configurable via options.
        const ticketNumbers = new Map<TicketNumberType, ITicketNumberSet>();
        ticketNumbers.set(TicketNumberType.traffic, { numbers: [], size: 25, threshold: 5 });
        ticketNumbers.set(TicketNumberType.dui, { numbers: [], size: 5, threshold: 1 });
        ticketNumbers.set(TicketNumberType.warning, { numbers: [], size: 10, threshold: 3 });

        return ticketNumbers;
    }

    private getDefaultOptions(): ITicketBookOptions {
        return {
            // Default options can be defined here in the future.
        };
    }
}