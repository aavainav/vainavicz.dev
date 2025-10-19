<template>
    <div id="f-form-viewer">
        <f-async-loader :op="async () => await FormViewerInitializer.initialize(await formCatalog.get(props.id))" :inject="false">
            <template v-slot:default="props" v-slot:loading>
                <component :is="props.component" v-bind="{ model: props.model }" />
            </template>
        </f-async-loader>
    </div>
</template> 

<script setup lang="ts">
import { FAsyncLoader } from "@forms/core";
import { IFormCatalog } from "@forms/catalog";
import { ServiceRegistry } from "@forms/services";
import { FormViewerInitializer } from "../services/form-viewer-initializer";

interface IFormViewerProps {
    id: string;
}

const props = defineProps<IFormViewerProps>();

const serviceRegistry = ServiceRegistry.get();
const formCatalog = serviceRegistry.getService<IFormCatalog>("form-catalog");
</script> 