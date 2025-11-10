import { ServiceRegistry } from "@forms/services";
import { ValidationService } from "./services/validation-service";

export namespace ValidationBootstrapper {
    export async function bootstrap(): Promise<void> {
        const serviceRegistry = ServiceRegistry.get();

        const validationService = new ValidationService();
        serviceRegistry.registerService(validationService.name, validationService);

        await validationService.(json);

        return Promise.resolve();
    }
}