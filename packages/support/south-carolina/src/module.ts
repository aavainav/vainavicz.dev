import { IModule, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { ISouthCarolinaService, SouthCarolinaService } from "./services";

export class SouthCarolinaModule implements IModule {
    readonly name = "south-carolina";
    readonly dependencies = [];

    initialize({ settings }: IModuleInitializer): void {
        //settings.bindToOptions(IS438CitationWorkerPoolOptions);
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<ISouthCarolinaService, SouthCarolinaService>(ISouthCarolinaService, SouthCarolinaService);
    }
}