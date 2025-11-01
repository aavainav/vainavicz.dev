import { FormCatalogBootstrapper} from "@forms/catalog";
import { IFormModel, CoreBootstrapper } from "@forms/core";
import { FormViewerBootstrapper } from "@forms/form-viewer";
import { NcicBootstrapper } from "@forms/ncic";
import { ServiceRegistry } from "@forms/services";
import { TicketBookBootstrapper } from "@forms/ticket-book";

export interface IWorkbenchBootstrapperOptions {
    // TODO: Figure out how to best handle passing in available forms.
    readonly availableForms?: IFormModel[];
    readonly useNcic: boolean;
    readonly useTicketBook: boolean;
}

export namespace WorkbenchBootstrapper {
    /** Starts the workbench bootstrapper that will handle initializing and loading the workbench. */
    export async function start(options: IWorkbenchBootstrapperOptions): Promise<void> {
        console.log("Workbench bootstrapper started with options:", options);

        // Create the service registry.
        ServiceRegistry.create();

        // Core packages bootstrapped first.
        await CoreBootstrapper.bootstrap();
        await FormCatalogBootstrapper.bootstrap(); 
        await FormViewerBootstrapper.bootstrap();

        // Optional packages based on workbench needs.
        if (options.useNcic) await NcicBootstrapper.bootstrap();
        if (options.useTicketBook) await TicketBookBootstrapper.bootstrap();
    }
}