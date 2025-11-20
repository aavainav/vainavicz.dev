<template>
    <f-form :form="props.form">
        <first-page :first-page="firstPage" />
        <second-page :second-page="secondPage" />
    </f-form>
</template>

<script setup lang="ts">
import { FForm } from "@forms/core";
import { DemoFormModel } from "../models/demo-form-model";
import { FirstPageModel } from "../models/first-page/first-page";
import { SecondPageModel } from "../models/second-page/second-page";

import FirstPage from "./first-page/first-page.vue";
import SecondPage from "./second-page/second-page.vue";

interface IDemoFormProps {
    form: DemoFormModel;
}

const props = defineProps<IDemoFormProps>();
const firstPage = props.form.getFirstPageCollection().getFirstPage<FirstPageModel>();
const secondPage = props.form.getSecondPageCollection().getFirstPage<SecondPageModel>();
</script>