<template>
    <div id="f-form-viewer" class="d-flex flex-column">
        <div class="container-fluid">
            <f-async-loader class="row" :op="async () => await FormViewerInitializer.initialize(await formCatalog.get(props.id))" :inject="false">
                <template v-slot:default="props: { form: FormModel, component: any }" v-slot:loading>
                    <div>
                        <notification 
                            v-for="(notification, index) in notificationService.messages" 
                            :key="index"
                            :message="notification.message"
                            :type="notification.type" />
                        <component :is="props.component" v-bind="{ form: reactive(props.form) }" />
                        <violation-helper :form="props.form" />
                        <form-viewer-options :form="props.form" />
                    </div>
                </template>
            </f-async-loader>
        </div>
    </div>
</template> 

<script setup lang="ts">
import { reactive } from "vue";
import { FAsyncLoader, FormModel } from "@forms/core";
import { IFormCatalog } from "@forms/catalog";
import { ServiceRegistry } from "@forms/services";
import { FormViewerInitializer } from "../services/form-viewer-initializer";
import NotificationService, { NotificationType } from "../services/notification-service";

import FormViewerOptions from "./form-viewer-options.vue";
import Notification from "./notifications/notification.vue";
import violationHelper from "./violation-helper/violation-helper.vue";

interface IFormViewerProps {
    id: string;
}

const props = defineProps<IFormViewerProps>();

const serviceRegistry = ServiceRegistry.get();
const formCatalog = serviceRegistry.getService<IFormCatalog>("form-catalog");
const notificationService = serviceRegistry.getService<NotificationService>("notification-service");

notificationService.notify("Form Viewer Loaded", NotificationType.Info);
</script> 