import { IService } from "@forms/services";
 
export enum NotificationType {
    Info,
    Warning,
    Error,
    Success
}

export interface INotification {
    readonly message: string;
    readonly type: NotificationType;
}

export interface INotificationService extends IService {
    readonly messages: Array<INotification>;
    notify(message: string, type: NotificationType): void;
}

/**
 * A service for managing and displaying notifications.
 * 
 * This class implements the `INotificationService` interface and provides
 * functionality to store and retrieve notifications, as well as to add new
 * notifications with a specified message and type.
 */
export default class NotificationService implements INotificationService {
    readonly name: string = "notification-service";
    readonly messages: Array<INotification> = [];

    /**
     * Retrieves the list of notifications.
     *
     * @returns {Array<INotification>} An array of notification objects.
     */
    getNotifications(): Array<INotification> {
        return this.messages;
    }

    /**
     * Sends a notification by adding a message and its type to the notification queue.
     *
     * @param message - The content of the notification message.
     * @param type - The type of the notification (e.g., success, error, info).
     */
    notify(message: string, type: NotificationType): void {
        this.messages.push({ message, type });
    }
}