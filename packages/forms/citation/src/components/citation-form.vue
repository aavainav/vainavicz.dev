<!-- TODO: Look into async loading the forms -->
<template>
    <FormContainer>
        <component
            v-for="[key, page] in Object.entries(formStore.formModel?.pages ?? {})"
            :key="page.id"
            :is="pageComponentMap[key]?.component"
            v-bind="{ [pageComponentMap[key]?.propName]: page }" />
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