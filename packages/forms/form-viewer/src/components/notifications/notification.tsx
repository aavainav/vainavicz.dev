import React from "react";
import { ServiceRegistry } from "@forms/service-registry";
import NotificationService, { INotification, NotificationType } from "../../services/notification-service";

interface INotificationProps {
    readonly notification: INotification;
}

export default function Notification({ notification }: INotificationProps): React.JSX.Element {
    const notificationService = ServiceRegistry.get().getService<NotificationService>("notification-service");

    const typeClass =
        notification.type === NotificationType.info ? "alert-info" :
        notification.type === NotificationType.warning ? "alert-warning" :
        notification.type === NotificationType.error ? "alert-danger" :
        notification.type === NotificationType.success ? "alert-success" : "";

    return (
        <div className={["alert", "d-flex", "justify-content-between", "shadow-flat", "rounded-0", "border-dark", typeClass].filter(Boolean).join(" ")} role="alert">
            <div>{notification.message}</div>
            <button type="button" className="btn-close" onClick={() => notificationService.remove(notification)} aria-label="Close" />
        </div>
    );
}
