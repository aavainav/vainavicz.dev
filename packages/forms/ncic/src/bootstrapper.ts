import { ServiceRegistry } from "@forms/services";
import { NcicService } from "./services/ncic-service";

export namespace NcicBootstrapper {
    export async function bootstrap(): Promise<void> {
        const service = ServiceRegistry.get();

        const ncicService = new NcicService();
        service.registerService(ncicService.name, ncicService);

        return Promise.resolve();
    }
}