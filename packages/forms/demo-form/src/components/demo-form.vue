<template>
    <FormContainer>
        <!-- TODO: Better approach to dynamically loading components with their model? -->
        <component
            v-for="page in props.formModel.pages.values()"
            :is="formConfiguration.formComponent.component"
            v-bind="page" />
    </FormContainer>
</template>

<script setup lang="ts">
import { FormContainer } from "@forms/core";
import { DemoFormModel } from "../models/demo-form";
import { formConfiguration } from "../services/demo-form-configuration";

interface IDemoFormProps {
    formModel: DemoFormModel;
}

const props = defineProps<IDemoFormProps>();
</script>