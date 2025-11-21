<template>
    <f-form :form="props.formManager.form">
        <first-page v-for="page in firstPages" :first-page="page" :form-manager="props.formManager" />
        <second-page v-for="page in secondPages" :second-page="page" :form-manager="props.formManager" />
    </f-form>
</template>

<script setup lang="ts">
import { FForm, FormManager } from "@forms/core";
import { DemoFormModel } from "../models/demo-form-model";
import { FirstPageModel } from "../models/first-page/first-page";
import { SecondPageModel } from "../models/second-page/second-page";

import FirstPage from "./first-page/first-page.vue";
import SecondPage from "./second-page/second-page.vue";

interface IDemoFormProps {
    formManager: FormManager<DemoFormModel>;
}

const props = defineProps<IDemoFormProps>();

const firstPages = props.formManager.form.getFirstPageCollection().getPages<FirstPageModel>();
const secondPages = props.formManager.form.getSecondPageCollection().getPages<SecondPageModel>();
</script>