<template>
    <f-async-loader id="f-form-viewer" class="d-flex flex-column" :op="async () => await FormViewerInitializer.initialize(await formCatalog.get(props.id))" :inject="false">
        <template v-slot:default="props: { form: FormModel, component: any }" v-slot:loading>
            <div class="container-fluid">
                <div class="row">
                    <ncic-search-window class="col-2" />
                    <f-form-stack-panel direction="vertical" class="col p-4">
                        <notification 
                            v-for="(notification, index) in notificationService.messages" 
                            :key="index"
                            :message="notification.message"
                            :type="notification.type" />
                        <component :is="props.component" v-bind="{ form: reactive(props.form) }" />
                    </f-form-stack-panel>
                    <violation-helper class="col-2" :form="props.form" />
                </div>
                <form-viewer-options :form="props.form" />
            </div>
        </template>
    </f-async-loader>
</template> 

<script setup lang="ts">
import { reactive } from "vue";
import { FAsyncLoader, FFormStackPanel, FormModel } from "@forms/core";
import { IFormCatalog } from "@forms/catalog";
import { NcicSearchWindow } from "@forms/ncic";
import { ServiceRegistry } from "@forms/services";
import { FormViewerInitializer } from "../services/form-viewer-initializer";
import NotificationService, { NotificationType } from "../services/notification-service";

import FormViewerOptions from "./form-viewer-options.vue";
import Notification from "./notifications/notification.vue";
import violationHelper from "../../../validation/src/components/violation-helper.vue";

interface IFormViewerProps {
    id: string;
}

const props = defineProps<IFormViewerProps>();

const serviceRegistry = ServiceRegistry.get();
const formCatalog = serviceRegistry.getService<IFormCatalog>("form-catalog");
const notificationService = serviceRegistry.getService<NotificationService>("notification-service");

notificationService.notify("Form Viewer Loaded", NotificationType.Info);
</script> 