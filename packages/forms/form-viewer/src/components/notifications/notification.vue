<template>
    <div 
        class="alert d-flex justify-content-between shadow-flat rounded-0 border-dark"
        :class="[ 
            {
                'alert-info': props.notification.type === NotificationType.info,
                'alert-warning': props.notification.type === NotificationType.warning,
                'alert-danger': props.notification.type === NotificationType.error, 
                'alert-success': props.notification.type === NotificationType.success,
            }
        ]" 
        role="alert">
            <div>{{ props.notification.message }}</div>
            <button type="button" class="btn-close" @click="notificationService.remove(props.notification)" aria-label="Close"></button>
    </div>
</template>

<script setup lang="ts">
import { ServiceRegistry } from "@forms/service-registry";
import NotificationService, { INotification, NotificationType } from "../../services/notification-service";

interface INotificationProps {
    notification: INotification
}

const props = defineProps<INotificationProps>();

const serviceRegistry = ServiceRegistry.get();
const notificationService = serviceRegistry.getService<NotificationService>("notification-service");

</script>