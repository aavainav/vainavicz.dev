<template>
    <f-async-loader id="f-form-viewer" class="d-flex flex-column" :op="async () => await FormViewerManager.load(await formCatalog.get(props.id))" :inject="false">
        <template v-slot:default="props: IFormPackage">
            <div class="container-fluid">
                <div class="row">
                    <ncic-search-window class="col-2 bg-white border-end h-100 position-fixed" />
                    <f-form-stack-panel direction="vertical" class="col p-4">
                        <div v-if="notificationService.messages.length > 0">
                            <notification 
                                v-for="(notification, index) in notificationService.messages" 
                                :key="index"
                                :notification="notification" />
                        </div>
                        <component :is="props.component" v-bind="{ form: reactive(props.formManager.form) }" />
                    </f-form-stack-panel>
                </div>
                <form-viewer-options :form="props.formManager.form" :form-factory="props.formManager.formFactory" />
            </div>
        </template>
    </f-async-loader>
</template> 

<script setup lang="ts">
import { onMounted, onUnmounted, reactive } from "vue";
import { IFormCatalog } from "@forms/catalog";
import { FAsyncLoader, FFormStackPanel } from "@forms/core";
import { NcicSearchWindow } from "@forms/ncic";
import { ServiceRegistry } from "@forms/service-registry";
import { FormViewerManager, IFormPackage } from "../services/form-viewer-manager";
import NotificationService, { INotification, NotificationType } from "../services/notification-service";

import FormViewerOptions from "./form-viewer-options.vue";
import Notification from "./notifications/notification.vue";

interface IFormViewerProps {
    id: string;
}

const props = defineProps<IFormViewerProps>();

const serviceRegistry = ServiceRegistry.get();
const formCatalog = serviceRegistry.getService<IFormCatalog>("form-catalog");
const notificationService = reactive(serviceRegistry.getService<NotificationService>("notification-service"));

onMounted(() => {
    notificationService.subscribe(handleNotifications);
    notificationService.notify("Welcome to the app!", NotificationType.info);
});

onUnmounted(() => { FormViewerManager.unload(); });

function handleNotifications(updatedMessages: INotification[]) {
    notificationService.messages.splice(0, notificationService.messages.length, ...updatedMessages);
}
</script>

<style scoped>
#f-form-viewer {
    background-color: #f4f4f4;
}
</style>