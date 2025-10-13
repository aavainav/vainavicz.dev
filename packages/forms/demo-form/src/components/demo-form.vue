<template> 
    <f-form-stack-panel direction="vertical">
        <h2>Demo Form</h2>
        <p>This is a demo form component for showcasing form functionalities.</p>
    </f-form-stack-panel>
</template>

<script setup lang="ts">
// @name FDemoForm
// @description A demo form component for showcasing form functionalities.
import { FFormStackPanel, FormModel } from "@forms/core";

interface IDemoFormProps {
    model: FormModel;
}

defineProps<IDemoFormProps>();
</script>