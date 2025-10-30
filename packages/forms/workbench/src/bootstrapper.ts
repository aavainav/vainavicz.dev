import { FormCatalogBootstrapper} from "@forms/catalog";
import { IFormModel } from "@forms/core";
import { FormViewerBootstrapper } from "@forms/form-viewer";
import { ServiceRegistry } from "@forms/services";
import { TicketBookBootstrapper } from "@forms/ticket-book";

export interface IWorkbenchBootstrapperOptions {
    // TODO: Figure out how to best handle passing in available forms.
    readonly availableForms?: IFormModel[]; 
}

export namespace WorkbenchBootstrapper {
    /** Starts the workbench bootstrapper that will handle initializing and loading the workbench. */
    export async function start(options: IWorkbenchBootstrapperOptions): Promise<void> {
        console.log("Workbench bootstrapper started with options:", options);

        // Create the service registry.
        ServiceRegistry.create();

        // Bootstrap other packages as needed.
        await FormCatalogBootstrapper.bootstrap(); 
        await FormViewerBootstrapper.bootstrap();
        await TicketBookBootstrapper.bootstrap();
    }
}