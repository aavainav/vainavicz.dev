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

/** Defines the notification service. */
export interface INotificationService extends IService {
    readonly name: string;
    /** The current list of active notifications. */
    readonly messages: Array<INotification>;

    /** Gets the current list of notifications. */
    getNotifications(): Array<INotification>;
    /** Adds a notification with the given message and type, automatically removing it after 5 seconds. */
    notify(message: string, type: NotificationType): void;
    /** Removes a notification from the queue. */
    remove(notification: INotification): void;
    /** Subscribes a callback to be invoked whenever the notification list changes; returns a function that removes the subscription. */
    subscribe(callback: (notifications: Array<INotification>) => void): () => void;
}

export default class NotificationService implements INotificationService {
    readonly name: string = "notification-service";
    readonly messages: Array<INotification> = Array<INotification>();

    private readonly subscribers: Array<(notifications: Array<INotification>) => void> = Array<(notifications: Array<INotification>) => void>();

    getNotifications(): Array<INotification> {
        return this.messages;
    }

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

    remove(notification: INotification): void {
        const index = this.messages.indexOf(notification);
        if (index !== -1) {
            this.messages.splice(index, 1);
            this.notifySubscribers();
        }
    }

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
