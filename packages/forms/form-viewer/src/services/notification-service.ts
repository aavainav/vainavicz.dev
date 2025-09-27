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

export interface INotificationService {
    readonly messages: Array<INotification>;
    notify(message: string, type: NotificationType): void;
}

export default class NotificationService implements INotificationService {
    readonly messages: Array<INotification> = [];

    getNotifications(): Array<INotification> {
        return this.messages;
    }

    notify(message: string, type: NotificationType): void {
        this.messages.push({ message, type });
    }
}