<template>
    <f-form>
        <f-form-stack-panel direction="vertical">
            <first-page :definition="definition" />
        </f-form-stack-panel>
    </f-form>
</template>

<script setup lang="ts">
// @name FDemoForm
// @description A demo form component for showcasing form functionalities.
import { FForm, FFormStackPanel, FormDefinition } from "@forms/core";
import { DemoFormModel } from "../models/demo-form";

import FirstPage from "./first-page/first-page.vue";

interface IDemoFormProps {
    definition: FormDefinition<DemoFormModel>;
}

defineProps<IDemoFormProps>();
</script>