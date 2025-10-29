<template>
    <div id="f-form-viewer" class="d-flex flex-column">
        <div class="container-fluid">
            <div class="row"> 
                <f-async-loader class="col" :op="async () => await FormViewerInitializer.initialize(await formCatalog.get(props.id))" :inject="false">
                    <template v-slot:default="props: { model: FormModel, component: any }" v-slot:loading>
                        <div>
                            <notification 
                                v-for="(notification, index) in notificationService.messages" 
                                :key="index"
                                :message="notification.message"
                                :type="notification.type" />
                            <component :is="props.component" v-bind="{ model: reactive(props.model) }" />
                            <form-viewer-options :model="props.model" />
                        </div>
                    </template>
                </f-async-loader>
            </div>
        </div>
    </div>
</template> 

<script setup lang="ts">
import { reactive } from "vue";
import { FAsyncLoader, FormModel } from "@forms/core";
import { IFormCatalog } from "@forms/catalog";
import { ServiceRegistry } from "@forms/services";
import { FormViewerInitializer } from "../services/form-viewer-initializer";
import NotificationService from "../services/notification-service";

import FormViewerOptions from "./form-viewer-options.vue";
import Notification from "./notifications/notification.vue";

interface IFormViewerProps {
    id: string;
}

const props = defineProps<IFormViewerProps>();

const serviceRegistry = ServiceRegistry.get();
const formCatalog = serviceRegistry.getService<IFormCatalog>("form-catalog");
const notificationService = serviceRegistry.getService<NotificationService>("notification-service");
</script> 