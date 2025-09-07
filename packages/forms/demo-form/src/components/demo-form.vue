<template>
    <form-container>
        <first-page :firstPageModel="formModel.pages['firstPage']" />
    </form-container>
</template>

<script setup lang="ts">
import { DemoFormModel } from "../models/demo-form";
import { FormContainer } from "@forms/core";

import FirstPage from "./first-page/first-page.vue";

interface IDemoFormProps {
    formModel: DemoFormModel;
}

defineProps<IDemoFormProps>();
</script>