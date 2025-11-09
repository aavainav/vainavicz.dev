import { ServiceRegistry } from "@forms/services";
import { ViolationLookupService } from "./services/violation-lookup-service";
import { ViolationLookupModalService } from "./services/violation-lookup-modal-service";

export namespace ViolationLookupBootstrapper {
    export async function bootstrap(): Promise<void> {
        const serviceRegistry = ServiceRegistry.get();

        const violationLookupModalService = new ViolationLookupModalService();
        serviceRegistry.registerService(violationLookupModalService.name, violationLookupModalService);

        const violationLookupService = new ViolationLookupService();
        serviceRegistry.registerService(violationLookupService.name, violationLookupService);

        return Promise.resolve();
    }
}