import { IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";

export class LoginModule implements IModule {
    readonly name = "login";
    readonly dependencies = [];

    initialize({ settings }: IModuleInitializer): void {
        //settings.bindToOptions(IAgencyOptions);
    }

    configureServices(registration: IServiceRegistration): void {
        //registration.register<IAgencyService, AgencyService>(IAgencyService, AgencyService);
    }

    configure({ config }: IModuleConfigurator): void {
    }
}