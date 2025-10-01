import { defineStore } from "pinia";
import TicketBook, { ITicketNumber, TicketBookType } from "../models/ticket-book";
import TicketBookService from "../services/ticket-book-service";

export const useTicketBookStore = defineStore("ticket-book", { 
    state: () => ({
        // TODO: Handle different ticket types.
        ticketBook: new TicketBook(),
        service: new TicketBookService(),
        isLoading: false,
        activeTab: TicketBookType.Traffic
    }),
    actions: {
        assignTicketNumber(): ITicketNumber | undefined {
            return this.service.assignTicketNumber(this.ticketBook);
        },
        refreshTicketBook(): void {
            this.service.refreshTicketBook(this.ticketBook);
        },
        recycleTicketNumber(ticketNumber: ITicketNumber): void {
            this.service.recycleTicketNumber(ticketNumber);
        },
        setActiveTab(tab: TicketBookType): void {
            this.activeTab = tab;
        }
    },
    getters: {
        getActiveTab: (state) => state.activeTab,
        getTicketBook: (state) => state.ticketBook,
        getNextAvailableTicketNumber(): ITicketNumber | undefined {
            // Find the first ticket number that is not expired.
            // TODO: Adjust comparison logic based on actual expirationDate type.
            return this.ticketBook.ticketNumbers.find(ticketNumber => ticketNumber.expirationDate > Date.now().toLocaleString());
        },
        getIsLoading: (state) => state.isLoading,
        getTicketCount: (state) => state.ticketBook.ticketNumbers.length,
        getIsBelowThreshold(): boolean {
            return this.getTicketCount <= this.getTicketBook.threshold;
        }
    }
});