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
            name: "code-list",
            title: "Code List",
            menu: {
                icon: "bi-buildings",
                title: "Code List",
                route: {
                    path: "/code-list",
                    lazy: () => import("./components/").then(m => ({ Component: m.default }))
                }
            }
        });
    }
}