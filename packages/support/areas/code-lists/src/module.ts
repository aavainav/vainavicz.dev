import { IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { IWorkbenchConfiguration, WorkbenchModule } from "@support/workbench";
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

    configure({ config }: IModuleConfigurator): void {
        const workbench = config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration);
        workbench.registerArea({
            name: "code-lists",
            menu: {
                icon: "card-list",
                title: "Code Lists",
                route: {
                    path: "/code-lists",
                    lazy: () => import("./components").then(m => ({ Component: m.default }))
                }
            }
        });
    }
}