import { IService } from "@forms/service-registry";
 
export enum NotificationType {
    info,
    warning,
    error,
    success
}

export interface INotification {
    readonly message: string;
    readonly type: NotificationType;
}

export interface INotificationService extends IService {
    readonly name: string;
    readonly messages: Array<INotification>;

    getNotifications(): Array<INotification>;
    notify(message: string, type: NotificationType): void;
    remove(notification: INotification): void;
    subscribe(callback: (notifications: Array<INotification>) => void): () => void;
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
    readonly messages: Array<INotification> = Array<INotification>();

    private readonly subscribers: Array<(notifications: Array<INotification>) => void> = Array<(notifications: Array<INotification>) => void>();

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
        const notification: INotification = { message, type };
        this.messages.push(notification);
        this.notifySubscribers();

        // Remove the notification after 5 seconds
        setTimeout(() => { 
            this.remove(notification);
            this.notifySubscribers();
        }, 5000);
    }

    /**
     * Removes a notification from the queue.
     * 
     * @param notification - The notification object to be removed.
     */
    remove(notification: INotification): void {
        const index = this.messages.indexOf(notification);
        if (index !== -1) {
            this.messages.splice(index, 1);
            this.notifySubscribers();
        }
    }

    /**
     * Subscribes a callback function to receive notifications whenever the notification list is updated.
     * The provided callback will be invoked with the current list of notifications.
     *
     * @param callback - A function that will be called with an array of notifications (`INotification[]`).
     * @returns A function that removes this subscription when called.
     */
    subscribe(callback: (notifications: INotification[]) => void): () => void {
        this.subscribers.push(callback);

        return () => {
            const index = this.subscribers.indexOf(callback);
            if (index !== -1) {
                this.subscribers.splice(index, 1);
            }
        };
    }

    private notifySubscribers(): void {
        this.subscribers.forEach((callback) => callback(this.messages));
    }
}