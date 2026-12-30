import { createService, IServiceRegistration, ServiceMap, Singleton } from "@shrub/core";
import { describe, expect, it, vi } from "vitest";

import { createServiceRegistration } from "../src/service-registration";

const IExampleService = createService<object>("example-service");

@Singleton
class ExampleService {
}

describe("createServiceRegistration", () => {
    it.each<keyof IServiceRegistration>([
        "register", "registerInstance", "registerScoped", "registerSingleton", "registerTransient",
        "tryRegister", "tryRegisterInstance", "tryRegisterScoped", "tryRegisterSingleton", "tryRegisterTransient"
    ])("passes %s on with all it is given, answers what shrub does, and gives the service's key", method => {
        const services = new ServiceMap();
        const registering = vi.spyOn(services, method);
        const onRegistered = vi.fn();
        const options = { sealed: true };

        const answer = createServiceRegistration(services, onRegistered)[method]<object, ExampleService>(IExampleService, ExampleService, options);

        expect(registering.mock.calls).toEqual([[IExampleService, ExampleService, options]]);
        expect(answer).toBe(registering.mock.results[0].value);
        expect(services.has(IExampleService)).toBe(true);
        expect(onRegistered.mock.calls).toEqual([["example-service"]]);
    });

    it("gives no key for a service shrub refuses", () => {
        const services = new ServiceMap();
        services.registerSingleton<object, ExampleService>(IExampleService, ExampleService, { sealed: true });
        const onRegistered = vi.fn();
        const registration = createServiceRegistration(services, onRegistered);

        expect(() => registration.register<object, ExampleService>(IExampleService, ExampleService)).toThrow("cannot be overridden");
        expect(registration.tryRegister<object, ExampleService>(IExampleService, ExampleService)).toBe(false);

        expect(onRegistered).not.toHaveBeenCalled();
    });

    it("gives the key of an instance that is itself false", () => {
        const onRegistered = vi.fn();

        createServiceRegistration(new ServiceMap(), onRegistered).registerInstance<boolean, boolean>(createService<boolean>("flag-service"), false);

        expect(onRegistered.mock.calls).toEqual([["flag-service"]]);
    });
});
