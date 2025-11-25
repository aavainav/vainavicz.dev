<template>
    <f-form :form="props.form">
        <f-page-collection :page-collection="props.form.getFirstPageCollection()">
            <template #default="page: FirstPageModel">
                <first-page :first-page="page" />
            </template>
        </f-page-collection>
        
        <f-page-collection :page-collection="props.form.getSecondPageCollection()">
            <template #default="page: SecondPageModel">
                <second-page :second-page="page" />
            </template>
        </f-page-collection>
    </f-form>
</template>

<script setup lang="ts">
import { FForm, FPageCollection } from "@forms/core";
import { DemoFormModel } from "../models/demo-form-model";
import { FirstPageModel } from "../models/first-page/first-page";
import { SecondPageModel } from "../models/second-page/second-page";

import FirstPage from "./first-page/first-page.vue";
import SecondPage from "./second-page/second-page.vue";

interface IDemoFormProps {
    form: DemoFormModel;
}

const props = defineProps<IDemoFormProps>();
</script>