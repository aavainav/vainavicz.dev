import { IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { IWorkbenchConfiguration } from "@support/workbench";
import { IGeneralService, GeneralService } from "./services";

export class GeneralModule implements IModule {
    readonly name = "general";
    readonly dependencies = [];

    initialize({ settings }: IModuleInitializer): void {
        //settings.bindToOptions(IS438CitationWorkerPoolOptions);
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<IGeneralService, GeneralService>(IGeneralService, GeneralService);
    }

    configure({ config }: IModuleConfigurator): void {
        const workbench = config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration);

        workbench.registerTab({
            name: "general",
            title: "General"
        });
    }
}