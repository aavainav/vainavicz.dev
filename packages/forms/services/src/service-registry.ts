export interface IService {
    /**
     * The unique name of the service.
     */
    readonly name: string;
}

export interface IServiceRegistry { 
    registerService(name: string, service: IService): void;
    getService<T extends IService>(name: string): T;
}

export class ServiceRegistry implements IServiceRegistry {
    private services: Map<string, IService> = new Map();
    private static instance: ServiceRegistry;

    private constructor() {}

    public static create(): ServiceRegistry {
        if (!ServiceRegistry.instance) {
            ServiceRegistry.instance = new ServiceRegistry();
        }

        return ServiceRegistry.instance;
    }

    public static get(): ServiceRegistry {
        if (!ServiceRegistry.instance) {
            throw new Error("ServiceRegistry is not initialized. Call create() first.");
        }
        
        return ServiceRegistry.instance;
    }

    /**
     * Registers a new service in the service registry.
     * 
     * @param name - The unique name of the service to register.
     * @param service - The service instance to associate with the given name.
     * @throws {Error} If a service with the specified name is already registered.
     */
    public registerService(name: string, service: IService): void {
        if (this.services.has(name)) {
            throw new Error(`Service with name ${name} is already registered.`);
        }

        this.services.set(name, service);
    }

    /**
     * Retrieves a registered service by its name.
     * 
     * @template TService - The type of the service to retrieve, which extends `IService`.
     * @param name - The name of the service to retrieve.
     * @returns The service instance cast to the specified type `TService`.
     * @throws {Error} If no service is registered with the given name.
     */
    public getService<TService extends IService>(name: string): TService {
        const service = this.services.get(name);
        if (!service) {
            throw new Error(`Service with name ${name} is not registered.`);
        }

        return <TService>service;
    }   
}