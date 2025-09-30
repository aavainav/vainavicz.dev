import { defineStore } from "pinia";
import TicketBook, { ITicketNumber } from "../models/ticket-book";

export const useTicketBookStore = defineStore("ticket-book", { 
    state: () => ({
        // TODO: Initialize with actual ticket book data.
        ticketBook: new TicketBook()
    }),
    actions: {
        // Define actions for ticket booking here.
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