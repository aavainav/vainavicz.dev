<template>
    <form-container>
        <first-page :firstPageModel="props.formModel.pages.get('firstPage')" />
    </form-container>
</template>

<script setup lang="ts">
import { DemoFormModel } from "../models/demo-form";
import { FormContainer } from "@forms/core";

import FirstPage from "./first-page/first-page.vue";

interface IDemoFormProps {
    formModel: DemoFormModel;
}

const props = defineProps<IDemoFormProps>();
</script>