<template>
    <div id="form-viewer" class="d-flex flex-column">
        <div v-if="formStore.formModel?.id">
            <div class="container-fluid">
                <div class="row">
                    <div class="col-2 border-end"><NcicSearchWindow /></div>
                    <div class="col">
                        <Notification 
                            v-for="(notification, index) in formViewerStore.getNotificationService?.getNotifications()"
                            :key="index"
                            class="mt-3 mb-0"
                            :message="notification.message"
                            :type="notification.type" />
                        <component :is="formComponent?.component" v-bind="formComponent?.props" />
                    </div>
                    <div class="col-2 ps-0 pe-0 border-start">                  
                        <ViolationHelper />
                    </div>
                </div>
            </div>
            <FormOptions :form-model="formStore.formModel" />
        </div>
        <div v-else>
            <NotFound />
        </div>
    </div>
</template>

<!-- TODO: Alias importing from mission-control package doesn't work with code behind files. -->
<script setup lang="ts">
// @name FormViewer
import { getActivePinia } from "pinia";
import { computed, onMounted, watch } from "vue";
import { onBeforeRouteLeave, useRoute, useRouter } from "vue-router";
import { useFormStore } from "@forms/core";
import { useTicketBookStore } from "@forms/ticket-book";
import { useFormViewerStore } from "../stores/form-viewer";
import FormOptions from "./form-options.vue";

import { CitationFormModel as SouthCarolinaCitationFormModel, formConfiguration as southCarolinaFormConfiguration } from "@forms/citation";
import { DemoFormModel, formConfiguration } from "@forms/demo-form";

import { NcicSearchWindow } from "@forms/ncic";

// ...import other form components
import NotFound from "./not-found.vue";
import ViolationHelper from "./violation-helper/violation-helper.vue";
import Notification from "./notifications/notification.vue";

console.log("Getting stores and route info...");

const router = useRouter();
const pinia = getActivePinia;

// Sanity checks
// In order for router and pinia to be defined, vite rollup options must be set to externalize these dependencies.
if (!router) throw new Error("Router instance is not available. Ensure Vue Router is properly initialized and provided.");
if (!pinia) throw new Error("Pinia instance is not available. Ensure Pinia is properly initialized and provided.");
if (!useFormViewerStore) throw new Error("useFormViewerStore is not available. Ensure the store is properly defined and imported.");
if (!useFormStore) throw new Error("useFormStore is not available. Ensure the store is properly defined and imported.");
if (!useTicketBookStore) throw new Error("useTicketBookStore is not available. Ensure the store is properly defined and imported.");

const formViewerStore = useFormViewerStore();
const formStore = useFormStore();
//const ticketBookStore = useTicketBookStore();
const route = useRoute();

// TODO: How can I handle initialization better?
onMounted(() => {
    formViewerStore.initializeTheme();

    if (route.params.id && typeof route.params.id === "string") {
        initializeFormForRoute(route.params.id);
    }
});

onBeforeRouteLeave(() => {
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
        case "south-carolina-citation":
          return {
              component: southCarolinaFormConfiguration.formComponent?.component ?? NotFound,
              props: { formModel: formStore.formModel as SouthCarolinaCitationFormModel || {} }
          };
        default:
          return {
              component: NotFound,
              props: undefined
          };
    }
});

function initializeFormForRoute(id: string) {
    switch (id) {
        case "demo-form":
            if (!formStore.formModel?.id) { 
                formStore.initializeFormModel(formConfiguration.formComponent.props.getFormModel());
                formViewerStore.initializeFormViewer(formConfiguration);

                // Initialize ticket book store if needed and assign number to form.
            }
            break;
        case "south-carolina-citation":
            if (!formStore.formModel?.id) { 
                formStore.initializeFormModel(southCarolinaFormConfiguration.formComponent.props.getFormModel());
                formViewerStore.initializeFormViewer(southCarolinaFormConfiguration);
            }
            break;
        // Add cases for other forms as needed
        default:
            // Handle unknown form ID if necessary
            break;
    }
}
</script>

<style scoped>
#form-viewer {
    transition: background-color 0.2s ease;
}
</style>