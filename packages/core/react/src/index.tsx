import React, { createContext, useContext, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createConfig, IModule, IModuleConfigurator, IModuleInitializer, IService, IServiceCollection } from "@shrub/core";

export const IReactConfiguration = createConfig<IReactConfiguration>();

/** Defines configuration for the React module. */
export interface IReactConfiguration {
    /** Renders the provided component at the root of the react app. */
    render(component: React.ComponentType<any>, props?: Record<string, any>): void;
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

/** Gets a service from the service collection. Use this in class components with contextType. */
export function getService<T>(services: IServiceCollection | undefined, service: IService<T>): T {
    if (!services) {
        throw new Error('Services not available');
    }

    return services.get<T>(service);
}

export class ReactModule implements IModule {
    readonly name = "react";

    // The root component used to render the app at the root element.
    private component: React.ComponentType<any>;
    private props: Record<string, any> = {};

    initialize({ config }: IModuleInitializer): void {
        config(IReactConfiguration).register(({ settings }) => ({
            render: (component, props) => {
                if (this.component) {
                    throw new Error("A component has already been mounted.");
                }

                this.component = component;
                this.props = props || {};
            }
        }));
    }

    async configure({ services, next }: IModuleConfigurator): Promise<void> {
        if (!document.getElementById("root")) {
            throw new Error(`An element with the id of 'root' must be defined in order for the react app to render.`)
        }

        // Render the element after all dependents have had a chance to configure.
        await next();

        const root = createRoot(document.getElementById("root")!);
        root.render(
            <StrictMode>
                <ServicesContext.Provider value={services}>
                    {React.createElement(this.component, this.props)}
                </ServicesContext.Provider>
            </StrictMode>
        );
    }
}