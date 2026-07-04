import { IModule, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { WorkbenchModule } from "@support/workbench";
import { ISearchService, SearchService } from "./services";

export class SearchModule implements IModule {
    readonly name = "search";
    readonly dependencies = [WorkbenchModule];

    initialize({ settings }: IModuleInitializer): void {
        //settings.bindToOptions(ISearchOptions);
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<ISearchService, SearchService>(ISearchService, SearchService);
    }
}