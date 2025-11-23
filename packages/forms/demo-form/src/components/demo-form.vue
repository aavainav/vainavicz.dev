<template>
    <f-form :form="props.formManager.form">
        <f-page-collection :page-collection="props.formManager.form.getFirstPageCollection()" @add-page="props.formManager.addPage" @delete-page="props.formManager.deletePage">
            <template #default="{ page: firstPage }">
                <first-page :first-page="firstPage" />
            </template>
        </f-page-collection>
        
        <f-page-collection :page-collection="props.formManager.form.getSecondPageCollection()">
            <template #default="{ page: secondPage }">
                <second-page :second-page="secondPage" />
            </template>
        </f-page-collection>
    </f-form>
</template>

<script setup lang="ts">
import { FForm, FPageCollection, FormManager } from "@forms/core";
import { DemoFormModel } from "../models/demo-form-model";

import FirstPage from "./first-page/first-page.vue";
import SecondPage from "./second-page/second-page.vue";

interface IDemoFormProps {
    formManager: FormManager<DemoFormModel>;
}

const props = defineProps<IDemoFormProps>();
</script>