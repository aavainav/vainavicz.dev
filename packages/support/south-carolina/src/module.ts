import { IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { ISouthCarolinaService, SouthCarolinaService } from "./services";
import { IWorkbenchConfiguration } from "@support/workbench";

export class SouthCarolinaModule implements IModule {
    readonly name = "south-carolina";
    readonly dependencies = [];

    initialize({ settings }: IModuleInitializer): void {
        //settings.bindToOptions(IS438CitationWorkerPoolOptions);
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<ISouthCarolinaService, SouthCarolinaService>(ISouthCarolinaService, SouthCarolinaService);
    }

    configure({ config }: IModuleConfigurator): void {
        const workbench = config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration);

        workbench.registerTab({
            name: "south-carolina",
            title: "SC"
        });
    }
}