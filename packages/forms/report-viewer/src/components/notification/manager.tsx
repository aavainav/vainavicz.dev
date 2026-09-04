import React, { useEffect, useState } from "react";
import { useService } from "@common/react";
import { FAlert } from "@forms/core";

import { useDisposables } from "@common/ui/dist/utils/disposable";

import { INotificationService, IReportViewerNotification } from "../../services/notification";

export interface IReportViewerNotificationItem {
    readonly id: number;
    readonly message: string;
    readonly type: "danger" | "info" | "success" | "warning";
}

let nextId = 1;
function toNotificationItem(notification: IReportViewerNotification): IReportViewerNotificationItem {
    return {
        id: nextId++,
        message: notification.message,
        type: notification.type
    };
}

/** Defines a manager component for displaying notifications in the window. */
export default function NotificationManager(): React.JSX.Element | null {
    const disposables = useDisposables();

    const [notifications, setNotifications] = useState<Array<IReportViewerNotificationItem>>([]);
    const notificationService = useService<INotificationService>(INotificationService);

    useEffect(() => {
        disposables.add(notificationService.onShowNotification(notification => {
            setNotifications(prev => [...prev, toNotificationItem(notification)]);
        }));
    }, [notificationService]);

    const removeNotification = (id: number) => {
        setNotifications(prev => prev.filter(notification => notification.id !== id));
    };

    return (
        <div className="alert-container report-viewer-notification-container position-fixed p-3 bottom-0 end-0">
            {notifications.map(notification => (
                <FAlert
                    key={notification.id}
                    message={notification.message}
                    type={notification.type}
                    onClose={() => removeNotification(notification.id)}
                />
            ))}
        </div>
    );
}
