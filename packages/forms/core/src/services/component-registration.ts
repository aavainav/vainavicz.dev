import { Component } from "vue";
import { FormModel } from "../models/form";

export type ComponentConstructor<T extends IComponent = IComponent> = { new(): T };
export type ComponentInstanceOrConstructor = IComponent | ComponentConstructor;

type ComponentInitializer<T> = {
    readonly register: (callback: (configurator: IComponentConfigurator) => T) => void;
};

export interface IComponentType<T> {
    readonly key: symbol;
}

export interface IComponentConfigurator {
    readonly config: IComponent;
    readonly next: () => Promise<void>;
}

type ComponentEntry = {
    readonly callback: (configurator: IComponentConfigurator) => any;
    readonly component: IComponent;
};

export interface IComponentInitializer {
    config<T>(type: IComponentType<T>): ComponentInitializer<T>;
}

export interface IComponent {
    name: string;
    /* Load component with their props. Key is the component, value is a record of prop names to FormModel */
    componentWithProps: Map<Component, Record<string, FormModel>>;

    initialize?: (init: IComponentInitializer) => void;
}

export interface IComponentRegistry {
    readonly components: IComponent[];

    getInstance<T extends IComponent>(ctor: ComponentConstructor<T>): T;
}

export class ComponentRegistration {
    private readonly components: ComponentInstanceOrConstructor[] = [];
    private isLoaded?: boolean;

    static register(components: ComponentInstanceOrConstructor[]): Promise<IComponentRegistry> {
        let registration = new ComponentRegistration();
        registration.useConfigurations(components);
        return registration.registerAsync();
    }

    async registerAsync(): Promise<IComponentRegistry> {
        const loadedComponents = await this.expandAndSortComponents("DemoForm");

        const configs = new Map<symbol, ComponentEntry>();
        loadedComponents.forEach(component => {
            if (component.initialize) {
                component.initialize({
                    config: type => ({ 
                        register: callback => configs.set(type.key, { callback, component })
                    })
                });
            } 
        });

        const iterator = loadedComponents[Symbol.iterator]();
        const next = async () => {
            for (const configuration of iterator) {
                await configure(configuration);
            }
        };

        return {
            components: await this.expandAndSortComponents("DemoForm")

        };
    }

    useConfigurations(components: ComponentInstanceOrConstructor[]): this {
        this.ensureNotLoaded();
        this.components.push(...components);
        return this;
    }

    private async expandAndSortComponents(name: string): Promise<IComponent[]> {
        let instances: Map<string, IComponent> = new Map<string, IComponent>();
        let sorted: IComponent[] = [];
        
        return sorted;
    }

    private ensureNotLoaded(): void {
        if (this.isLoaded) {
            throw new Error("Components have already been loaded.");
        }
    }
}