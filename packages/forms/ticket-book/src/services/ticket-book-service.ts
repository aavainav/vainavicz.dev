import { IService } from "@forms/services";
import { ITicketBook, ITicketNumber } from "../models/ticket-book";
import { formatDate } from "../utilities/date-formatter";

export interface ITicketBookService extends IService {
    assignTicketNumber(ticketBook: ITicketBook): ITicketNumber | undefined;
    refreshTicketBook(ticketBook: ITicketBook): Promise<void>;
    recycleTicketNumber(ticketNumber: ITicketNumber): void;
}

export class TicketBookService implements ITicketBookService {
    readonly name: string = "ticket-book-service";

    assignTicketNumber(ticketBook: ITicketBook): ITicketNumber | undefined {
        if (ticketBook.ticketNumbers.length === 0) {
            console.warn("No ticket numbers available to assign.");
            return undefined;
        }
        
        return ticketBook.ticketNumbers.pop();
    }

    async refreshTicketBook(ticketBook: ITicketBook): Promise<void> {       
        console.log("Refreshing ticket book:", ticketBook);
        
        const ticketCount = ticketBook.ticketNumbers.length;
        const amountToFetch = ticketBook.size - ticketCount;

        for (let i = 0; i < amountToFetch; i++) {
            if (ticketBook.ticketNumbers.length >= ticketBook.size) break;

            // Simulate async fetching of numbers.
            await new Promise((resolve) => setTimeout(resolve, 1000));
            ticketBook.ticketNumbers.push({ 
                id: crypto.randomUUID(),
                prefix: `TICKET-`,
                number: `${Math.floor(Math.random() * 10000)}`,
                formattedNumber: `TICKET-${Math.floor(Math.random() * 10000)}`,  
                expirationDate: formatDate(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000))
            });
        }

        console.log("Ticket book refreshed:", ticketBook);

        return Promise.resolve();
    }

    recycleTicketNumber(ticketNumber: ITicketNumber): void {
        // Implementation for recycling a ticket number
        console.log("Recycling ticket number:", ticketNumber);
        // Logic to recycle the ticket number would go here.
    } 
}