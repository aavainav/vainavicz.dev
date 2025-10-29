<template>
    <div 
        class="alert d-flex justify-content-between shadow-flat rounded-0 border-dark"
        :class="[ 
            {
                'alert-info': props.type === NotificationType.Info,
                'alert-warning': props.type === NotificationType.Warning,
                'alert-danger': props.type === NotificationType.Error,
                'alert-success': props.type === NotificationType.Success,
            }
        ]" 
        role="alert">
            <div>{{ props.message }}</div>
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
</template>

<script setup lang="ts">
import { NotificationType } from "../../services/notification-service";

interface INotificationProps {
    message: string;
    type: NotificationType;
}

const props = withDefaults(defineProps<INotificationProps>(), {
    type: NotificationType.Info
});
</script>