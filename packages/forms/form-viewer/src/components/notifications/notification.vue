<template>
    <div 
        class="alert alert-dismissable rounded-0"
        :class="[ 
            {
                'alert-info': props.type === 'info',
                'alert-warning': props.type === 'warning',
                'alert-danger': props.type === 'error',
                'alert-success': props.type === 'success',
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

interface INotificationProps {
    message: string;
    type: 'info' | 'warning' | 'error' | 'success';
    customClasses?: Array<string>;
}

const props = withDefaults(defineProps<INotificationProps>(), {
    type: 'info'
});
</script>