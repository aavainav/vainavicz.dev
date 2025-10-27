<template>
    <div id="f-form-viewer" class="d-flex flex-column">
        <div class="container-fluid">
            <div class="row"> 
                <f-async-loader class="col" :op="async () => await FormViewerInitializer.initialize(await formCatalog.get(props.id))" :inject="false">
                    <template v-slot:default="props" v-slot:loading>
                        <component :is="props.component" v-bind="{ model: reactive(props.model) }" />
                    </template>
                </f-async-loader>
            </div>
        </div>
        <form-viewer-options :form-model="undefined" />
    </div>
</template> 

<script setup lang="ts">
import { reactive } from "vue";
import { FAsyncLoader } from "@forms/core";
import { IFormCatalog } from "@forms/catalog";
import { ServiceRegistry } from "@forms/services";
import { FormViewerInitializer } from "../services/form-viewer-initializer";

import formViewerOptions from "./form-viewer-options.vue";

interface IFormViewerProps {
    id: string;
}

const props = defineProps<IFormViewerProps>();

const serviceRegistry = ServiceRegistry.get();
const formCatalog = serviceRegistry.getService<IFormCatalog>("form-catalog");
</script> 