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
            name: "users",
            menu: {
                icon: "people",
                title: "Users",
                route: {
                    path: "/users",
                    lazy: () => import("./components").then(m => ({ Component: m.default }))
                }
            }
        });

        workbench.registerChildRoute(
            "workbench", 
            { 
                path: "/user/:agencyOri/:userId", 
                lazy: () => import("./components/user/user-loader").then(module => ({ Component: module.default }))
            }
        );

        /* workbench.registerChildRoute(
            "workbench", 
            { 
                path: "/user/:agencyOri/new", 
                lazy: () => import("./components/user/user-details").then(module => ({ Component: module.UserDetails }))
            }
        ); */
    }
}