<template>
    <div class="form-viewer d-flex justify-content-center flex-column">
        <div v-if="formStore.formModel.id">
            <component :is="formComponent?.component" v-bind="formComponent?.props" />
            <FormAiAssist :formModel="formComponent.props.formModel" />
            <FormAuditDetails />
            <FormOptions :formOptionActions="[]" />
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
import { computed, onMounted, watch } from "vue";
import { useRoute } from "vue-router";
import { useFormStore } from "@forms/core";
//import { useFormViewerStore } from "../stores/form-viewer";
import FormOptions from "./form-options.vue";

// Map form IDs to components
import { DemoForm } from "@forms/demo-form";
import { IDemoForm, DemoFormModel } from "@forms/demo-form";

// ...import other form components
import NotFound from "./not-found.vue";
import FormAiAssist from "./form-ai-assist.vue";
import FormAuditDetails from "./form-audit-details.vue";
//import FormDataDetails from "./form-data-details.vue";

const formStore = useFormStore();
const route = useRoute();

// TODO: How can I handle initialization better?
onMounted(() => {
    if (route.params.id && typeof route.params.id === "string") {
        initializeFormForRoute(route.params.id);
    }
});

watch(() => route.params.id, (id) => {
  initializeFormForRoute(id as string);
});

const formComponent = computed(() => {
  switch (route.params.id) {
    case "demo-form":
      return {
        component: DemoForm,
        props: {
          formModel: formStore.formModel as IDemoForm
        }
      };
    default:
      return {
        component: NotFound,
        props: {}
      };
  }
});

// TODO: better approach
/* const formOptionActions = computed(() => {
  return [
    {
      label: "Log Form Data",
      href: "#",
      onClick: () => {
        console.log("Form Data:", formStore.formModel);
        alert("Form data logged to console.");
      }
    }
  ];
}); */

function initializeFormForRoute(id: string) {
    switch (id) {
        case "demo-form":
            if (!formStore.formModel.id) {
                const demoForm = DemoFormModel.create("Demo Form");
                formStore.initializeFormModel(demoForm);
            }
            break;
        // Add cases for other forms as needed
        default:
            // Handle unknown form ID if necessary
            break;
    }
}
</script>