import React, { createContext, useContext, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { IModule, IModuleConfigurator, IService, IServiceCollection } from "@shrub/core";

// Create the context with an undefined default value
export const ServicesContext = createContext<IServiceCollection | undefined>(undefined);

export function useServices() {
    const context = useContext<IServiceCollection | undefined>(ServicesContext);

    if (!context) {
        throw new Error('useServices must be used within a ServicesProvider');
    }
    
    return context;
}

export function useService<T>(service: IService<T>): T {
    const context = useContext<IServiceCollection | undefined>(ServicesContext);

    if (!context) {
        throw new Error('useService must be used within a ServicesProvider');
    }

    return context.get<T>(service);
}

export class ReactModule implements IModule {
    readonly name = "react";

    // The root component used to render the app at the root element.
    readonly component: React.ComponentType<any>;

    async configure({ settings, services, next }: IModuleConfigurator): Promise<void> {
        if (document.getElementById("root")) {
            throw new Error(`An element with the id of 'root' must be defined in order for the react app to render.`)
        }

        // Render the element after all dependents have had a chance to configure.
        await next();

        const root = createRoot(document.getElementById("root")!);
        root.render(
            <StrictMode>
                <ServicesContext.Provider value={services}>
                    <this.component />
                </ServicesContext.Provider>
            </StrictMode>
        );
    }
}