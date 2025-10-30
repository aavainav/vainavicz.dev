import { ServiceRegistry } from "@forms/services";
import { TicketBookType } from "./models/ticket-book";
import { TicketBookService } from "./services/ticket-book-service";
import { formatDate } from "./utilities/date-formatter";
import { TicketBook } from "./models/ticket-book";

export namespace TicketBookBootstrapper {
    export async function bootstrap(): Promise<void> {
        const service = ServiceRegistry.get();

        const ticketBookService = new TicketBookService(new TicketBook(
            TicketBookType.Traffic,
            [{ 
                id: crypto.randomUUID(),
                prefix: `TICKET-`,
                number: `${Math.floor(Math.random() * 10000)}`,
                formattedNumber: `TICKET-${Math.floor(Math.random() * 10000)}`,  
                expirationDate: formatDate(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000))
            }]
        ));

        ticketBookService.refreshTicketBook();

        service.registerService(ticketBookService.name, ticketBookService);

        return Promise.resolve();
    }
} 