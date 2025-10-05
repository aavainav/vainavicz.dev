import { markRaw } from "vue";
import { createConfig, 
    IConfiguration, 
    IConfigurator,
    IConfigurationType,
    IDynamicRouteConfiguration, 
    IOptionAction, 
    IConfigurationInitializer } from "@forms/core";

export const IDemoFormConfiguration = createConfig<IDemoFormConfiguration>();
export interface IDemoFormConfiguration {
    registerRoute(route: IDynamicRouteConfiguration): void;
}

export class DemoFormConfiguration implements IConfiguration {
    configureServices?: (() => void) | undefined;
    readonly id: string = crypto.randomUUID();
    readonly name: string = "Demo Form Configuration";

    actions: IOptionAction[];
    routeConfig: IDynamicRouteConfiguration;

    initialize?(init: IConfigurationInitializer): void { 
        init.config(IDemoFormConfiguration).register((configurator: IConfigurator) => ({
            registerRoute: (route: IDynamicRouteConfiguration) => {
                this.routeConfig = markRaw(route);
            }
        }));
    }

    get<T>(type: IConfigurationType<T>): T {
        throw new Error("Method not implemented.");
    }
}