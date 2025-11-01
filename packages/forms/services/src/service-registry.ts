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

/**
 * A singleton service registry that allows registering and retrieving services by name.
 * 
 * The `ServiceRegistry` class is designed to manage a collection of services, ensuring
 * that each service is uniquely identified by a name. It follows the singleton pattern,
 * meaning only one instance of the registry exists throughout the application.
 * 
 * ## Usage
 * - Use `ServiceRegistry.create()` to initialize the singleton instance.
 * - Use `ServiceRegistry.get()` to retrieve the singleton instance.
 * - Use `registerService()` to add a service to the registry.
 * - Use `getService()` to retrieve a registered service by its name.
 * 
 * ## Example
 * ```typescript
 * // Initialize the registry
 * ServiceRegistry.create();
 * 
 * // Retrieve the singleton instance
 * const registry = ServiceRegistry.get();
 * 
 * // Register a service
 * registry.registerService('myService', new MyService());
 * 
 * // Retrieve the registered service
 * const myService = registry.getService<MyService>('myService');
 * ```
 * 
 * @remarks
 * - Attempting to register a service with a name that is already in use will throw an error.
 * - Attempting to retrieve a service that has not been registered will throw an error.
 * 
 * @public
 */
export class ServiceRegistry implements IServiceRegistry {
    private services: Map<string, IService> = new Map();
    private static instance: ServiceRegistry;

    private constructor() {}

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

    /**
     * Creates a new instance of the `ServiceRegistry` class.
     * 
     * @throws {Error} If the `ServiceRegistry` instance has already been created.
     * @returns {ServiceRegistry} A new instance of the `ServiceRegistry`.
     */
    public static create(): ServiceRegistry {
        if (ServiceRegistry.instance) {
            throw new Error("ServiceRegistry has already been created. Use get() to retrieve the instance.");
        }

        return new ServiceRegistry();
    }

    /**
     * Retrieves the singleton instance of the ServiceRegistry.
     * 
     * @returns The existing instance of the ServiceRegistry.
     * @throws {Error} If the ServiceRegistry has not been initialized by calling `create()` first.
     */
    public static get(): ServiceRegistry {
        if (!ServiceRegistry.instance) {
            throw new Error("ServiceRegistry is not initialized. Call create() first.");
        }
        
        return ServiceRegistry.instance;
    }
}