import { IModule, IModuleConfigurator, IServiceRegistration } from "@shrub/core";
import { IReactRouterService, ReactRouterModule } from "@common/react-router";

import { IModuleService, ModuleService } from "./services/module";

/** Defines the devtools module: a page of its own, at `/devtools`, showing the app's modules. An app lists it before the module that creates the router, as a route added after that is ignored. */
export class DevtoolsModule implements IModule {
    readonly name = "devtools";
    readonly dependencies = [ReactRouterModule];

    configureServices(registration: IServiceRegistration): void {
        registration.register<IModuleService, ModuleService>(IModuleService, ModuleService);
    }

    configure({ services }: IModuleConfigurator): void {
        services.get<IReactRouterService>(IReactRouterService).addRoute({
            id: "devtools",
            path: "/devtools/:name?",
            // a chunk of its own, so an app's visitors don't download the page until one opens it
            lazy: () => import("./components/devtools").then(module => ({ Component: module.default }))
        });
    }
}
