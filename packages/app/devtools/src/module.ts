import { IModule, IModuleConfigurator, IServiceRegistration } from "@shrub/core";
import { IReactRouterService, ReactRouterModule } from "@common/react-router";

import { IModuleService, ModuleService } from "./services/module";

/** Defines the devtools module: a page in the site's shell, at `/devtools`, showing the site's modules. It configures after the workbench adds the shell's route, which the page goes in, and before the workbench creates the router, as a route added after that is ignored. */
export class DevtoolsModule implements IModule {
    readonly name = "devtools";
    readonly dependencies = [ReactRouterModule];

    configureServices(registration: IServiceRegistration): void {
        registration.register<IModuleService, ModuleService>(IModuleService, ModuleService);
    }

    configure({ services }: IModuleConfigurator): void {
        services.get<IReactRouterService>(IReactRouterService).addChildRoute("workbench", {
            id: "devtools",
            path: "devtools/:name?",
            // a chunk of its own, so the site's visitors don't download the page until one opens it
            lazy: () => import("./components/devtools").then(module => ({ Component: module.default }))
        });
    }
}
