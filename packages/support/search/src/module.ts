import { IModule, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { ISearchService, SearchService } from "./services";

export class SearchModule implements IModule {
    readonly name = "search";
    readonly dependencies = [];

    initialize({ settings }: IModuleInitializer): void {
        //settings.bindToOptions(IS438CitationWorkerPoolOptions);
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<ISearchService, SearchService>(ISearchService, SearchService);
    }
}