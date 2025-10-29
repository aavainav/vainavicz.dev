import { ServiceRegistry } from "@forms/services";
import { TicketBookService } from "./services/ticket-book-service";

export namespace TicketBookBootstrapper {
    export async function bootstrap(): Promise<void> {
        const service = ServiceRegistry.get();
        const ticketBookService = new TicketBookService();
        service.registerService(ticketBookService.name, ticketBookService);

        return Promise.resolve();
    }
}