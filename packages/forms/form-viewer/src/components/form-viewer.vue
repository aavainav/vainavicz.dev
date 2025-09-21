<template>
    <div class="form-viewer d-flex justify-content-center flex-column">
        <div v-if="formStore.formModel.id">
            <div class="container-fluid">
                <div class="row">
                    <component class="col" :is="formComponent?.component" v-bind="formComponent?.props" />
                    <!-- <FormAuditDetails /> -->                   
                    <ViolationHelper class="col" />
                </div>
            </div>
            <FormOptions />
        </div>
        <div v-else>
            <!-- TODO: placeholder object or display loading spinner -->
            Loading...
        </div>
    </div>
</template>

<!-- TODO: Alias importing from mission-control package doesn't work with code behind files. -->
<script setup lang="ts">
// @name FormViewer
import { getActivePinia } from "pinia";
import { computed, onMounted, onUnmounted, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useFormStore } from "@forms/core";
import { useFormViewerStore } from "../stores/form-viewer";
import FormOptions from "./form-options.vue";

import { CitationFormModel as MichiganCitationFormModel, formConfiguration as michiganFormConfiguration } from "@forms/citation";
import { DemoFormModel, formConfiguration } from "@forms/demo-form";

// ...import other form components
import NotFound from "./not-found.vue";
import ViolationHelper from "./violation-helper/violation-helper.vue";

console.log("Getting stores and route info...");

const router = useRouter();
const pinia = getActivePinia;

// Sanity checks
// In order for router and pinia to be defined, vite rollup options must be set to externalize these dependencies.
if (!router) throw new Error("Router instance is not available. Ensure Vue Router is properly initialized and provided.");
if (!pinia) throw new Error("Pinia instance is not available. Ensure Pinia is properly initialized and provided.");
if (!useFormViewerStore) throw new Error("useFormViewerStore is not available. Ensure the store is properly defined and imported.");
if (!useFormStore) throw new Error("useFormStore is not available. Ensure the store is properly defined and imported.");

const formViewerStore = useFormViewerStore();
const formStore = useFormStore();
const route = useRoute();

// TODO: How can I handle initialization better?
onMounted(() => {
    if (route.params.id && typeof route.params.id === "string") {
        initializeFormForRoute(route.params.id);
    }
});

onUnmounted(() => {
    formStore.unloadForm();
    formViewerStore.unloadFormViewer();
});

watch(() => route.params.id, (id) => {
    initializeFormForRoute(id as string);
});

const formComponent = computed(() => {
    switch (route.params.id) {
        case "demo-form":
          return {
              component: formConfiguration.formComponent?.component ?? NotFound,
              props: { formModel: formStore.formModel as DemoFormModel || {} }
          };
        case "michigan-citation":
          return {
              component: michiganFormConfiguration.formComponent?.component ?? NotFound,
              props: { formModel: formStore.formModel as MichiganCitationFormModel || {} }
          };
        default:
          return {
              component: NotFound,
              props: {}
          };
    }
});

function initializeFormForRoute(id: string) {
    switch (id) {
        case "demo-form":
            if (formConfiguration.formComponent?.props?.formModel && !formStore.formModel.id) { 
                formStore.initializeFormModel(formConfiguration.formComponent.props.formModel);
                formViewerStore.initializeFormViewer(formConfiguration);
            }
            break;
        case "michigan-citation":
            if (michiganFormConfiguration.formComponent?.props?.formModel && !formStore.formModel.id) { 
                formStore.initializeFormModel(michiganFormConfiguration.formComponent.props.formModel);
                formViewerStore.initializeFormViewer(michiganFormConfiguration);
            }
            break;
        // Add cases for other forms as needed
        default:
            // Handle unknown form ID if necessary
            break;
    }
}
</script>