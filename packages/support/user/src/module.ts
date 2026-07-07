import { IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { IWorkbenchConfiguration, WorkbenchModule } from "@support/workbench";
import { IUserService, UserService } from "./services";

export class UserModule implements IModule {
    readonly name = "user";
    readonly dependencies = [WorkbenchModule];

    initialize({ settings }: IModuleInitializer): void {
        //settings.bindToOptions(IUserOptions);
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<IUserService, UserService>(IUserService, UserService);
    }

    configure({ config }: IModuleConfigurator): void {
        const workbench = config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration);
        workbench.registerArea({
            name: "user",
            title: "User",
            menu: {
                icon: "bi-buildings",
                title: "User",
                route: {
                    path: "/user",
                    lazy: () => import("./components/").then(m => ({ Component: m.default }))
                }
            }
        });
    }
}