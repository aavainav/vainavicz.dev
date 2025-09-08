<template>
    <div class="form-viewer d-flex justify-content-center flex-column">
        <component :is="formComponent?.component" v-bind="formComponent?.props" />
        <form-ai-assist :formModel="formComponent.props.formModel" />
        <form-data-details :formModel="formComponent.props.formModel" />
        <form-options :formOptionActions="formOptionActions" />
    </div>
</template>

<!-- TODO: Alias importing from mission-control package doesn't work with code behind files. -->
<script setup lang="ts">
// @name FormViewer
import { computed } from "vue";
import { useRoute } from "vue-router";
import { useFormStore } from "@forms/core";
import FormOptions from "./form-options.vue";
import formAiAssist from "./form-ai-assist.vue";
import FormDataDetails from "./form-data-details.vue";

// Map form IDs to components
import { DemoForm } from "@forms/demo-form";
import { IDemoForm, DemoFormModel } from "@forms/demo-form";

// ...import other form components
import NotFound from "./not-found.vue";

const formStore = useFormStore();

const route = useRoute();

// Look into different way to do this.
const formComponent = computed(() => {
  switch (route.params.id) {
    case "demo-form":
      // TODO: Different way to initialize?
      formStore.formModel = DemoFormModel.initialize("Demo Form");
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
const formOptionActions = computed(() => {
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
});
</script>
 
<style scoped>

</style>