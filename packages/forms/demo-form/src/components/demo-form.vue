<template>
    <f-form :form="props.form">
        <first-page v-for="page in firstPageCollection" :first-page="page" :form-manager="props.formManager" />
        <second-page v-for="page in secondPageCollection" :second-page="page" :form-manager="props.formManager" />
    </f-form>
</template>

<script setup lang="ts">
import { FForm, FormManager, FormModel } from "@forms/core";
import { DemoFormModel } from "../models/demo-form-model";
import { FirstPageModel } from "../models/first-page/first-page";
import { SecondPageModel } from "../models/second-page/second-page";

import FirstPage from "./first-page/first-page.vue";
import SecondPage from "./second-page/second-page.vue";

interface IDemoFormProps {
    form: DemoFormModel;
    formManager: FormManager<FormModel>;
}

const props = defineProps<IDemoFormProps>();
const firstPageCollection = props.form.getFirstPageCollection().getPages<FirstPageModel>();
const secondPageCollection = props.form.getSecondPageCollection().getPages<SecondPageModel>();
</script>