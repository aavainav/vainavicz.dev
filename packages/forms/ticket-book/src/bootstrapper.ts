import { ServiceRegistry } from "@forms/service-registry";
import { TicketBookService } from "./services/ticket-book-service";
import { TicketBook } from "./models/ticket-book";

export namespace TicketBookBootstrapper {
    export async function bootstrap(): Promise<void> {
        const serviceRegistry = ServiceRegistry.get();

        // TODO: Allow configuration of existing ticket numbers and options.
        const ticketBookService = new TicketBookService(new TicketBook());

        await ticketBookService.refreshTicketBook();

        serviceRegistry.registerService(ticketBookService.name, ticketBookService);

        return Promise.resolve();
    }
}