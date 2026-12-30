import { IServiceRegistration } from "@shrub/core";

/** Makes the registration one module is handed: it passes each call on to the services every module shares, answers what they answer, and calls `onRegistered` with the key of each service they take. One module's alone, so modules loading side by side are never mixed up, and one that keeps it to register a service later is still known by it. */
export function createServiceRegistration(services: IServiceRegistration, onRegistered: (key: string) => void): IServiceRegistration {
    // a register method throws when it refuses a service, and a tryRegister one answers false
    const record = <TResult>(key: string, result: TResult): TResult => {
        if (result !== false) {
            onRegistered(key);
        }

        return result;
    };

    return {
        register: (service, ctor, options) => record(service.key, services.register(service, ctor, options)),
        registerInstance: (service, instanceOrConstructor, options) => {
            const instance = services.registerInstance(service, instanceOrConstructor, options);
            // recorded whatever it is, as the instance may itself be false
            onRegistered(service.key);
            return instance;
        },
        registerScoped: (service, ctorOrFactory, options) => record(service.key, services.registerScoped(service, ctorOrFactory, options)),
        registerSingleton: (service, ctorOrFactory, options) => record(service.key, services.registerSingleton(service, ctorOrFactory, options)),
        registerTransient: (service, ctorOrFactory, options) => record(service.key, services.registerTransient(service, ctorOrFactory, options)),
        tryRegister: (service, ctor, options) => record(service.key, services.tryRegister(service, ctor, options)),
        tryRegisterInstance: (service, instance, options) => record(service.key, services.tryRegisterInstance(service, instance, options)),
        tryRegisterScoped: (service, ctorOrFactory, options) => record(service.key, services.tryRegisterScoped(service, ctorOrFactory, options)),
        tryRegisterSingleton: (service, ctorOrFactory, options) => record(service.key, services.tryRegisterSingleton(service, ctorOrFactory, options)),
        tryRegisterTransient: (service, ctorOrFactory, options) => record(service.key, services.tryRegisterTransient(service, ctorOrFactory, options))
    };
}
