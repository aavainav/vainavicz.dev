import { defineStore } from "pinia";
import TicketBook, { ITicketNumber } from "../models/ticket-book";
import TicketBookService from "../services/ticket-book-service";

export const useTicketBookStore = defineStore("ticket-book", { 
    state: () => ({
        // TODO: Initialize with actual ticket book data.
        ticketBook: new TicketBook(),
        service: new TicketBookService()
    }),
    actions: {
        refreshTicketBook() {
            this.service.refreshTicketBook(this.ticketBook);
        }
    },
    getters: {
        getTicketBook: (state) => state.ticketBook,
        getNextTicketNumber(): ITicketNumber | undefined {
            const currentTicket = this.getTicketBook.ticketNumbers[this.getTicketBook.ticketNumbers.length - 1];
            if (currentTicket) {
                const nextNumber = parseInt(currentTicket.number) + 1;
                return {
                    id: currentTicket.id,
                    prefix: currentTicket.prefix,
                    number: `${nextNumber}`,
                    formattedNumber: `${currentTicket.prefix}${nextNumber}`,
                    expirationDate: currentTicket.expirationDate
                };
            }
            
            return undefined;
        }
    }
});