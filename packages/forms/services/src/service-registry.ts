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

    public registerService(name: string, service: IService): void {
        if (this.services.has(name)) {
            throw new Error(`Service with name ${name} is already registered.`);
        }
        this.services.set(name, service);
    }

    public getService<T extends IService>(name: string): T {
        const service = this.services.get(name);
        if (!service) {
            throw new Error(`Service with name ${name} is not registered.`);
        }
        return <T>service;
    }   
}