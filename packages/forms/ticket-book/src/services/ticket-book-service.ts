import { ITicketBook } from "../models/ticket-book";

export interface ITicketBookService {
    refreshTicketBook(ticketBook: ITicketBook): Promise<void>;
}

export default class TicketBookService implements ITicketBookService {
    async refreshTicketBook(ticketBook: ITicketBook): Promise<void> {
        // Implementation for refreshing the ticket book
        

        return Promise.resolve();
    }
}