<template>
    <div 
        class="alert d-flex justify-content-between rounded-0"
        :class="[ 
            {
                'alert-info': props.type === NotificationType.Info,
                'alert-warning': props.type === NotificationType.Warning,
                'alert-danger': props.type === NotificationType.Error,
                'alert-success': props.type === NotificationType.Success,
            },
            props.customClasses
        ]" 
        role="alert">
            <div>{{ props.message }}</div>
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
</template>

<script setup lang="ts">
// @name Notification
import { withDefaults, defineProps } from "vue";
import { NotificationType } from "../../services/notification-service";

interface INotificationProps {
    message: string;
    type: NotificationType;
    customClasses?: Array<string>;
}

const props = withDefaults(defineProps<INotificationProps>(), {
    type: NotificationType.Info
});
</script>