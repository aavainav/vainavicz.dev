import { Component } from "vue";
import { FormModel } from "../models/form";

export type ComponentConstructor<T extends IComponent = IComponent> = { new(): T };
export type ComponentInstanceOrConstructor = IComponent | ComponentConstructor;
export type ComponentResolvable = ComponentInstanceOrConstructor | (() => Promise<ComponentInstanceOrConstructor>);

type ComponentInitializer<T> = {
    readonly register: (callback: (configurator: IComponentConfigurator) => T) => void;
};

export function createComponent<T>(): IComponentType<T> {
    return { key: Symbol() };
}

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

export class ComponentLoadError extends Error {
    constructor(message: string) {
        super(message);
        Object.setPrototypeOf(this, ComponentLoadError.prototype);
    }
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
    private isLoaded?: boolean = false;

    static register(component: ComponentInstanceOrConstructor): Promise<IComponentRegistry>;
    static register(components: ComponentInstanceOrConstructor[]): Promise<IComponentRegistry>;
    static register(componentsOrComponent: ComponentInstanceOrConstructor | ComponentInstanceOrConstructor[]): Promise<IComponentRegistry> {
        let registration = new ComponentRegistration();
        const components = Array.isArray(componentsOrComponent) ? componentsOrComponent : [componentsOrComponent];
        registration.useComponents(components);
        return registration.registerAsync();
    }

    async registerAsync(): Promise<IComponentRegistry> {
        const loadedComponents = await this.expandAndSortComponents();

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

        return {
            components: loadedComponents,
            getInstance: <T extends IComponent>(ctor: ComponentConstructor<T>) => {
                const result = loadedComponents.find(component => component instanceof ctor);
                if (!result) {
                    throw new Error("Component instance not found");
                }
        
                return <T>result;
            }
        };
    }

    useComponents(components: ComponentInstanceOrConstructor[]): this {
        this.ensureNotLoaded();
        this.components.push(...components);
        return this;
    }

    private async expandAndSortComponents(): Promise<IComponent[]> {
        let instances: Map<Function, IComponent> = new Map<Function, IComponent>();
        let resolved: IComponent[] = [];

        const getInstance = async (component: ComponentResolvable): Promise<IComponent> => {
            if (typeof component === "function") {
                let instance = instances.get(<any>component);
                if (!instance) {
                    try {
                        instance = new (<ComponentConstructor<IComponent>>component)();
                        if (instance.constructor === component) {
                            instances.set(<any>component, instance);
                        }
                    }
                    catch {
                        const instanceOrCtor = await Promise.resolve<ComponentInstanceOrConstructor>((<Function>component)());
                        instance = await getInstance(instanceOrCtor);
                    }
                }
        
                // resolve incase the dependency is a function that returned a promise
                return <IComponent>instance;
            }

            if (typeof component === "object") {
                if (!this.isComponent(component)) {
                    throw new ComponentLoadError(`Object (${(<object>component).constructor.name}) is not a component.`);
                }

                const ctor = <ComponentConstructor<IComponent>>component.constructor;
                if (ctor !== Object.prototype.constructor) {
                    if (instances.has(ctor)) {
                        throw new ComponentLoadError(`Duplicate component instances ${component.name}.`);
                    }

                    instances.set(ctor, component);
                }

                return component;
            }

            throw new ComponentLoadError(`Invalid dependency type (${typeof component}).`);
        };

        for (const component of this.components) {
            resolved.push(await getInstance(component));
        }

        return resolved;
    }

    private ensureNotLoaded(): void {
        if (this.isLoaded) {
            throw new Error("Components have already been loaded.");
        }
    }

    private isComponent(obj: any): obj is IComponent {
        // a component only requires a name so that's all we can really check for
        return typeof obj === "object" && obj.name !== undefined;
    }
}