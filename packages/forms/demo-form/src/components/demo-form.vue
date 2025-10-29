<template>
    <f-form :model="props.model">
        <first-page :first-page="firstPage" />
        <second-page :second-page="secondPage" />
    </f-form>
</template>

<script setup lang="ts">
import { FForm, PageDefinition } from "@forms/core";
import { DemoFormModel } from "../models/demo-form";
import { FirstPageModel } from "../models/first-page/first-page";
import { SecondPageModel } from "../models/second-page/second-page";

import FirstPage from "./first-page/first-page.vue";
import SecondPage from "./second-page/second-page.vue";

interface IDemoFormProps {
    model: DemoFormModel;
}

const props = defineProps<IDemoFormProps>();
const firstPage = props.model.getFirstPageCollection().getFirstPage<FirstPageModel>();
const secondPage = props.model.getSecondPageCollection().getFirstPage<SecondPageModel>();
</script>