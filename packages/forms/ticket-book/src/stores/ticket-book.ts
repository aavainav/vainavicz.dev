import { defineStore } from "pinia";
import TicketBook, { ITicketNumber } from "../models/ticket-book";
import TicketBookService from "../services/ticket-book-service";

export const useTicketBookStore = defineStore("ticket-book", { 
    state: () => ({
        // TODO: Initialize with actual ticket book data.
        ticketBook: new TicketBook(),
        service: new TicketBookService(),
        isLoading: false
    }),
    actions: {
        assignTicketNumber(): ITicketNumber | undefined {
            return this.service.assignTicketNumber(this.ticketBook);
        },
        refreshTicketBook() {
            this.service.refreshTicketBook(this.ticketBook);
        },
        recycleTicketNumber(ticketNumber: ITicketNumber) {
            this.service.recycleTicketNumber(ticketNumber);
        }
    },
    getters: {
        getTicketBook: (state) => state.ticketBook,
        getNextAvailableTicketNumber(): ITicketNumber | undefined {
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
        },
        getIsLoading: (state) => state.isLoading,
        getTicketCount: (state) => state.ticketBook.ticketNumbers.length,
        getIsBelowThreshold(): boolean {
            return this.getTicketCount <= this.getTicketBook.threshold;
        }
    }
});