import { IModule, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { WorkbenchModule } from "@support/workbench";
import { ICodeListService, CodeListService } from "./services";

export class CodeListModule implements IModule {
    readonly name = "code-list";
    readonly dependencies = [WorkbenchModule];

    initialize({ settings }: IModuleInitializer): void {
        //settings.bindToOptions(ICodeListOptions);
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<ICodeListService, CodeListService>(ICodeListService, CodeListService);
    }
}