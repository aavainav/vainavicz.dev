import { IService } from "@forms/services";
import { ITicketBook, ITicketNumber, TicketBook, TicketNumberType } from "../models/ticket-book";
import { formatDate } from "../utilities/date-formatter";

export interface ITicketBookService extends IService {
    readonly ticketBook: TicketBook;

    getTicketBook(): TicketBook;
    refreshTicketBook(ticketBook: ITicketBook): Promise<void>;
    recycleTicketNumber(ticketNumber: ITicketNumber): void;
}

/**
 * The `TicketBookService` class provides functionality for managing a ticket book,
 * including assigning ticket numbers, refreshing the ticket book, and recycling ticket numbers.
 * It implements the `ITicketBookService` interface.
 */
export class TicketBookService implements ITicketBookService {
    readonly name: string = "ticket-book-service";
    readonly ticketBook: TicketBook;

    /**
     * Initializes a new instance of the TicketBookService class.
     *
     * @param ticketBook - An instance of the TicketBook class used to manage ticket booking operations.
     */
    constructor(ticketBook: TicketBook) {
        this.ticketBook = ticketBook;
    }

    /**
     * Retrieves the current instance of the TicketBook.
     * 
     * @returns {TicketBook} The initialized TicketBook instance.
     * @throws {Error} If the TicketBook instance is not initialized.
     */
    getTicketBook(): TicketBook {
        if (!this.ticketBook) {
            throw new Error("TicketBook is not initialized.");
        }
        
        return this.ticketBook;
    }

    /**
     * Refreshes the ticket book by adding new ticket numbers until the ticket book reaches its specified size.
     * This method simulates asynchronous fetching of ticket numbers, with a delay for each new ticket added.
     *
     * @param ticketBook - The ticket book object to be refreshed. It contains the current list of ticket numbers
     * and the desired size of the ticket book.
     * 
     * @returns A promise that resolves once the ticket book has been refreshed.
     */
    async refreshTicketBook(): Promise<void> {
        console.log("Refreshing ticket book:", this.ticketBook);
        
        this.ticketBook.ticketNumbers.forEach((set, type) => {
            const amountToFetch = set.size - set.numbers.length;

            for (let i = 0; i < amountToFetch; i++) {
                if (set.numbers.length >= set.size) break;

                // Remove prefix after implementation.
                const typePrefix = TicketNumberType[type].substring(0, 3).toUpperCase();

                this.ticketBook.addTicketNumber(type, {
                    prefix: typePrefix,
                    number: `${Math.floor(Math.random() * 10000)}`,
                    formattedNumber: `${typePrefix}-${Math.floor(Math.random() * 10000)}`,
                    expirationDate: formatDate(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000))
                });
            }
        });

        console.log("Ticket book refreshed:", this.ticketBook);

        return Promise.resolve();
    }

    recycleTicketNumber(ticketNumber: ITicketNumber): void {
        // Implementation for recycling a ticket number
        console.log("Recycling ticket number:", ticketNumber);
        // Logic to recycle the ticket number would go here.
    } 
}