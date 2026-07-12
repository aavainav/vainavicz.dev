import { createService, Singleton } from "@shrub/core";

export const ITicketNumberService = createService<ITicketNumberService>("support-ticket-number-service");

export interface ITicketNumberService {

}

@Singleton
export class TicketNumberService implements ITicketNumberService {
}