import { ServiceRegistry } from "@forms/services";
import { ViolationLookupService } from "./services/violation-lookup-service";

export namespace NcicBootstrapper {
    export async function bootstrap(): Promise<void> {
        const serviceRegistry = ServiceRegistry.get();

        const violationLookupService = new ViolationLookupService();
        serviceRegistry.registerService(violationLookupService.name, violationLookupService);

        return Promise.resolve();
    }
}