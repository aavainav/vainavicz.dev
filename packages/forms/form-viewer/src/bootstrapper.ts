import { ServiceRegistry } from "@forms/service-registry";
import NotificationService from "./services/notification-service";

export namespace FormViewerBootstrapper {
    export async function bootstrap(): Promise<void> {
        const serviceRegistry = ServiceRegistry.get();
        const notificationService = new NotificationService();
        serviceRegistry.registerService(notificationService.name, notificationService);
    }
}