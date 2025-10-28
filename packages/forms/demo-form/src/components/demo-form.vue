<template>
    <f-form :model="props.model">
        <first-page :first-page="firstPage" />
    </f-form>
</template>

<script setup lang="ts">
import { FForm } from "@forms/core";
import { DemoFormModel } from "../models/demo-form";
import { FirstPageModel } from "../models/first-page/first-page";

import FirstPage from "./first-page/first-page.vue";

interface IDemoFormProps {
    model: DemoFormModel;
}

const props = defineProps<IDemoFormProps>();
const firstPage = props.model.getFirstPageCollection().getFirstPage<FirstPageModel>();
</script>