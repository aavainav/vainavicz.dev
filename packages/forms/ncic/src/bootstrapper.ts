import { ServiceRegistry } from "@forms/service-registry";
import { NcicService } from "./services/ncic-service";

export namespace NcicBootstrapper {
    export async function bootstrap(): Promise<void> {
        const serviceRegistry = ServiceRegistry.get();

        const ncicService = new NcicService();
        serviceRegistry.registerService(ncicService.name, ncicService);

        return Promise.resolve();
    }
}