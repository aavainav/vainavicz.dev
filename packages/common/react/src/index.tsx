import React, { createContext, createElement, useContext, StrictMode, ReactNode } from "react";
import { createRoot, Root } from "react-dom/client";
import { createConfig, createService, IModule, IModuleConfigurator, IModuleInitializer, IService, IServiceCollection, IServiceRegistration } from "@shrub/core";

export const IReactRootService = createService<IReactRootService>("react-root-service")
export const IReactConfiguration = createConfig<IReactConfiguration>();

/** Defines configuration for the react module. */
export interface IReactConfiguration {
    /** Allows configuring the root object of the app before rendering. */
    configure(callback: (root: Root) => void): void;
    /** Renders the provided component at the root of the react app. */
    render(component: React.ComponentType<any>, props?: Record<string, any>): void;
}

/** Defines the service for the react module. */
export interface IReactRootService {
    /** The react root object for the current application. */
    readonly root: Root;
}

// Create the context with an undefined default value
export const ServicesContext = createContext<IServiceCollection | undefined>(undefined);

/** Uses the current react app context to get a list of services. */
export function useServices(): IServiceCollection {
    const context = useContext<IServiceCollection | undefined>(ServicesContext);

    if (!context) {
        throw new Error('useServices must be used within a ServicesProvider');
    }

    return context;
}

/** Uses the current react app context to get a service from the service collection. */
export function useService<T>(service: IService<T>): T {
    const context = useContext<IServiceCollection | undefined>(ServicesContext);

    if (!context) {
        throw new Error('useService must be used within a ServicesProvider');
    }

    return context.get<T>(service);
}

export class ReactModule implements IModule {
    private root?: Root;
    // The root component used to render the app at the root element.
    private component: React.ComponentType<any>;
    private props: React.ComponentProps<any>;

    private render?: () => ReactNode;

    readonly name = "react";

    initialize({ config }: IModuleInitializer): void {
        config(IReactConfiguration).register(({ settings }) => ({
            configure: callback => callback(this.root!),
            render: (component, props) => {
                if (this.component) {
                    throw new Error("A component has already been rendered at the root.");
                }

                this.component = component;
                this.props = props || {};
            }
        }));
    }

    configureServices(registration: IServiceRegistration): void {
        const self = this;
        registration.registerInstance(IReactRootService, { 
            get root() {
                return self.root!;
            }
        });
    }

    async configure({ services, next }: IModuleConfigurator): Promise<void> {
        if (!document.getElementById("root")) {
            throw new Error(`An element with the id of 'root' must be defined in order for the react app to render.`)
        }

        // Create the root object for the react app.
        this.root = createRoot(document.getElementById("root")!);

        // Allow dependancies to configure the root app before rendering.
        await next();

        const app = createElement(this.component, this.props);
        const servicesProvider = createElement(ServicesContext.Provider, { value: services }, app);
        const strictMode = createElement(StrictMode, undefined, servicesProvider);

        this.render = () => strictMode;
        this.root.render(this.render?.());
    }
}