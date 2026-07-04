import { IModule, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { WorkbenchModule } from "@support/workbench";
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
}