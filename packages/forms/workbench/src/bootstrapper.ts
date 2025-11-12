import { FormCatalogBootstrapper} from "@forms/catalog";
import { IFormModel, CoreBootstrapper } from "@forms/core";
import { FormViewerBootstrapper } from "@forms/form-viewer";
import { NcicBootstrapper } from "@forms/ncic";
import { ServiceRegistry } from "@forms/service-registry";
import { TicketBookBootstrapper } from "@forms/ticket-book";
import { ViolationLookupBootstrapper } from "@forms/violation-lookup";

export interface IWorkbenchBootstrapperOptions {
    // TODO: Figure out how to best handle passing in available forms.
    readonly availableForms?: IFormModel[];
    /** The option to use NCIC component which allows for NCIC-related functionalities. */
    readonly useNcic: boolean;
    /** The option to use Ticket Book component which allows for ticket-related functionalities. */
    readonly useTicketBook: boolean;
    /** The option to use Violation Lookup component which allows for violation-related functionalities. */
    readonly useViolationLookup: boolean;
}

export namespace WorkbenchBootstrapper {
    /** Starts the workbench bootstrapper that will handle initializing and loading the workbench. */
    export async function start(options: IWorkbenchBootstrapperOptions): Promise<void> {
        // Create the service registry.
        ServiceRegistry.create();

        // Core packages bootstrapped first.
        await CoreBootstrapper.bootstrap();
        await FormCatalogBootstrapper.bootstrap(); 
        await FormViewerBootstrapper.bootstrap();

        // Optional packages based on workbench needs.
        if (options.useNcic) await NcicBootstrapper.bootstrap();
        if (options.useTicketBook) await TicketBookBootstrapper.bootstrap();
        if (options.useViolationLookup) await ViolationLookupBootstrapper.bootstrap();
    }
}