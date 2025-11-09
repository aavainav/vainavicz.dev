import { ServiceRegistry } from "@forms/services";
import { ViolationLookupService } from "./services/violation-lookup-service";

export namespace NcicBootstrapper {
    export async function bootstrap(): Promise<void> {
        const serviceRegistry = ServiceRegistry.get();

        const ncicService = new NcicService();
        serviceRegistry.registerService(ncicService.name, ncicService);

        return Promise.resolve();
    }
}