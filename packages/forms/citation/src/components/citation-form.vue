<!-- TODO: Look into async loading the forms -->
<template>
    <FormContainer>
        <component
            v-for="page in formStore.formModel?.pages"
            :key="page.id"
            :is="pageComponentMap[page.name]?.component"
            v-bind="{ [pageComponentMap[page.name]?.propName]: page }" />
    </FormContainer>
</template>

<script setup lang="ts">
import { FormContainer } from "@forms/core";
import { CitationFormModel } from "../models/citation-form";
import { pageComponentMap } from "../services/page-component-map";

import { useFormStore } from "@forms/core";

interface ICitationFormProps {
    formModel: CitationFormModel;
}
 
defineProps<ICitationFormProps>();
const formStore = useFormStore();
</script> 