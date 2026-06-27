import { IModule, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { IWorkbenchService, WorkbenchService } from "./services";

export class WorkbenchModule implements IModule {
    readonly name = "workbench";
    readonly dependencies = [];

    initialize({ settings }: IModuleInitializer): void {
        //settings.bindToOptions(IS438CitationWorkerPoolOptions);
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<IWorkbenchService, WorkbenchService>(IWorkbenchService, WorkbenchService);
    }
}