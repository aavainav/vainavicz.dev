import { ServiceRegistry } from "@forms/services";
import { TicketBookService } from "./services/ticket-book-service";
import { TicketBook } from "./models/ticket-book";

export namespace TicketBookBootstrapper {
    export async function bootstrap(): Promise<void> {
        const service = ServiceRegistry.get();

        // TODO: Allow configuration of existing ticket numbers and options.
        const ticketBookService = new TicketBookService(new TicketBook());

        await ticketBookService.refreshTicketBook();

        service.registerService(ticketBookService.name, ticketBookService);

        return Promise.resolve();
    }
} 