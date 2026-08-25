import { IModule, IModuleConfigurator, IServiceRegistration } from "@shrub/core";
import { IWorkbenchConfiguration, WorkbenchModule } from "@support/workbench";

import { ILoginService, LoginService } from "./services";

export class LoginModule implements IModule {
    readonly name = "login";
    readonly dependencies = [WorkbenchModule];

    configureServices(registration: IServiceRegistration): void {
        registration.register<ILoginService, LoginService>(ILoginService, LoginService);
    }

    configure({ config }: IModuleConfigurator): void {
        const workbench = config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration);
        workbench.registerRoute({ id: "login", path: "/login", lazy: () => import("./components").then(module => ({ Component: module.LoginLoader }))});
    }
}