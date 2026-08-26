import { IFilterComposition, ITicketNumber } from "@api/ethos";
import { createService, Singleton } from "@shrub/core";
import { IEthosClientService } from "@support/workbench";

export const ITicketNumberService = createService<ITicketNumberService>("area-ticket-number-service");

/** Defines the options for requesting a page of ticket numbers. */
export interface ITicketNumberListOptions {
    readonly pageNumber: number;
    readonly pageSize: number;
    readonly filter?: IFilterComposition;
}

/** Defines a single page of ticket numbers along with the total number of records available. */
export interface ITicketNumberListResult {
    readonly data: Array<ITicketNumber>;
    readonly totalRecords: number;
}

export interface ITicketNumberService {
    /** Gets a page of ticket numbers for the agency the user is logged into. */
    getTicketNumbers(options: ITicketNumberListOptions): Promise<ITicketNumberListResult>;
}

@Singleton
export class TicketNumberService implements ITicketNumberService {
    constructor(
        @IEthosClientService private readonly clientService: IEthosClientService) {
    }

    async getTicketNumbers(options: ITicketNumberListOptions): Promise<ITicketNumberListResult> {
        const response = await this.clientService.getTicketNumberList(options);

        if (!response.success || !response.result) {
            throw new Error(`The following error occurred while fetching ticket numbers: ${response.error}`);
        }

        return response.result;
    }
}
