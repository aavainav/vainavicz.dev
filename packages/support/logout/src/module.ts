import { IModule, IModuleConfigurator, IServiceRegistration } from "@shrub/core";
import { IWorkbenchConfiguration, WorkbenchModule } from "@support/workbench";
import { ILogoutService, LogoutService } from "./services";

export class LogoutModule implements IModule {
    readonly name = "logout";
    readonly dependencies = [WorkbenchModule];

    configureServices(registration: IServiceRegistration): void {
        registration.register<ILogoutService, LogoutService>(ILogoutService, LogoutService);
    }

    configure({ config }: IModuleConfigurator): void {
        const workbench = config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration);
        workbench.registerRoute({ id: "logout", path: "/logout", lazy: () => import("./components").then(module => ({ Component: module.default }))});
    }
}