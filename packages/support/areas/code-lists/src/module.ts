import { IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration, SingletonServiceFactory } from "@shrub/core";
import { IWorkbenchConfiguration, WorkbenchModule } from "@support/workbench";
import { ICodeListService, ICodeListValueService, CodeListService, CodeListValueService, ICodeListManager } from "./services";

export class CodeListModule implements IModule {
    readonly name = "code-list";
    readonly dependencies = [WorkbenchModule];

    initialize({ settings }: IModuleInitializer): void {
        //settings.bindToOptions(ICodeListOptions);
    }

    configureServices(registration: IServiceRegistration): void {
        const codeListServiceFactory = new SingletonServiceFactory(CodeListService);
        registration.registerSingleton<ICodeListManager, CodeListService>(ICodeListManager, codeListServiceFactory);
        registration.registerSingleton<ICodeListService, CodeListService>(ICodeListService, codeListServiceFactory);
        registration.register<ICodeListValueService, CodeListValueService>(ICodeListValueService, CodeListValueService);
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
                    lazy: () => import("./components").then(module => ({ Component: module.CodeLists }))
                }
            }
        });

        const codeListLoaderComponent = () => import("./components/code-list").then(module => ({ Component: module.CodeListLoader }));
        workbench.registerChildRoute("workbench", { path: "/code-list/new", lazy: codeListLoaderComponent });
        workbench.registerChildRoute("workbench", { path: "/code-list/:codeListId", lazy: codeListLoaderComponent });

        //workbench.registerChildRoute("workbench", { path: "/code-list-value/:codeListValueId", lazy: userLoaderComponent });
    }
}