import { Component } from "vue";
import { FormModel, IForm } from "./form";

export type FormConstructor<T extends IForm = IForm> = { new(): T };

type ConfigurationInitializer<T> = {
    readonly register: (callback: (configurator: IConfigurator) => T) => void;
};

interface IDynamicComponentProps {
    readonly getModel: () => FormModel;
}

export interface IConfigurationType<T> {
    readonly key: symbol;
}

export interface IConfigurator {
    readonly config: IConfiguration;
    readonly next: () => Promise<void>;
}

export interface IDynamicRouteConfiguration {
    readonly path: string;
    readonly content?: () => Promise<Component>;
    readonly props: IDynamicComponentProps;
    readonly redirect?: string;
}
 
export interface IOptionAction {
    readonly label: string;
    readonly action?: (model: FormModel) => void;
}

export interface IConfigurationInitializer {
    config<T>(type: IConfigurationType<T>): ConfigurationInitializer<T>;
}

export function createConfig<T>(): IConfigurationType<T> {
    return { key: Symbol() };
}

export interface IConfiguration {
    readonly id: string;
    readonly name: string;
    readonly actions: Array<IOptionAction>;
    readonly routeConfig: IDynamicRouteConfiguration;

    get<T>(type: IConfigurationType<T>): T;

    initialize?: (init: IConfigurationInitializer) => void;
    // TODO: implement service configuration
    configureServices?: () => void;
}

export class ConfigurationLoader {
    static configurations: IConfiguration[] = [];

    static load(configurator: IConfiguration): IConfiguration {
        //const loader = new ConfigurationLoader();

        this.configurations.push(configurator);

        return configurator;
    }

    async load(): Promise<IConfiguration> {
        return ConfigurationLoader.configurations[0];
    }
}