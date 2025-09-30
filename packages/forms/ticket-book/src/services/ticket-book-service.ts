import { ITicketBook } from "../models/ticket-book";

export interface ITicketBookService {
    refreshTicketBook(ticketBook: ITicketBook): Promise<void>;
}

export default class TicketBookService implements ITicketBookService {
    async refreshTicketBook(ticketBook: ITicketBook): Promise<void> {
        // Implementation for refreshing the ticket book
        
        console.log("Refreshing ticket book:", ticketBook);
        
        // Simulate async operation
        await new Promise((resolve) => setTimeout(resolve, 1000));
        ticketBook.ticketNumbers.push({ 
            id: crypto.randomUUID(),
            prefix: `TICKET-`,
            number: `${Math.floor(Math.random() * 10000)}`,
            formattedNumber: `TICKET-${Math.floor(Math.random() * 10000)}`,  
            expirationDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) 
        });

        console.log("Ticket book refreshed:", ticketBook);

        return Promise.resolve();
    }
}