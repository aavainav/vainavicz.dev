import { IModule, IModuleInitializer, IServiceRegistration } from "@shrub/core";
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
}