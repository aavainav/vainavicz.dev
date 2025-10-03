import { Component } from "vue";
import { FormModel, IForm } from "./form";

export type FormConstructor<T extends IForm = IForm> = { new(): T };

interface IDynamicComponentProps {
    readonly getModel: () => FormModel;
}

export interface IDynamicComponent {
    [key: string]: string | Component | FormModel;
    readonly component: Component;
    readonly props: IDynamicComponentProps;
}
 
export interface IOptionAction {
    [key: string]: string | ((model: FormModel) => void) | undefined;
    readonly label: string;
    readonly action?: (model: FormModel) => void;
}

export interface IConfiguration {
    readonly id: string;
    readonly name: string;
    readonly actions: Array<IOptionAction>;
    readonly component: IDynamicComponent;

    initialize?: () => void;
    // TODO: implement service configuration
    configureServices?: () => void;
}

export class ConfigurationLoader {
    static configurations: IConfiguration[] = [];

    static async loadConfiguration(configId: string): Promise<IConfiguration> {
        const config = this.configurations.find(c => c.id === configId);
        if (config) {
            return config;
        }
        throw new Error(`Configuration with id ${configId} not found`);
    }
}