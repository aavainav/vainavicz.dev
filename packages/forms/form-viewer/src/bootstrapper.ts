import { ServiceRegistry } from "@forms/services";
import NotificationService from "./services/notification-service";

export namespace FormViewerBootstrapper {
    export async function bootstrap(): Promise<void> {
        const service = ServiceRegistry.get();
        const notificationService = new NotificationService();
        service.registerService(notificationService.name, notificationService);
    }
}