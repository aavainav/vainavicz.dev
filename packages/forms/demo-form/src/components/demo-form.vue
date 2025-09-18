<!-- TODO: Look into async loading the forms -->
<template #default>
    <FormContainer>
        <component
            v-for="page in props.formModel.pages.values()"
            :is="pageComponentMap[page.name]?.component"
            v-bind="{ [pageComponentMap[page.name]?.propName]: page }" />
    </FormContainer>
</template>

<script setup lang="ts">
import { FormContainer } from "@forms/core";
import { DemoFormModel } from "../models/demo-form";
import { pageComponentMap } from "../services/page-component-map";

interface IDemoFormProps {
    formModel: DemoFormModel;
}

const props = defineProps<IDemoFormProps>();
</script>