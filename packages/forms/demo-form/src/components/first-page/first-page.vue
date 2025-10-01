<template>
    <Page :page="props.firstPageModel" :formType="FormType.Crash">
        <h1>First Page</h1>
        <HeaderSection :sectionModel="props.firstPageModel?.headerSection" />
        <Dropzone v-if="props.firstPageModel?.onPersonDrop" :onDrop="props.firstPageModel?.onPersonDrop" />
        <PersonSection :sectionModel="props.firstPageModel?.personSection" />
        <VehicleSection :sectionModel="props.firstPageModel?.vehicleSection" />
    </Page>
</template>

<script setup lang="ts">
import { Dropzone, FormType, Page } from "@forms/core";
import { FirstPageModel } from "../../models/first-page/first-page";

import HeaderSection from "./header-section.vue";
import PersonSection from "./person-section.vue";
import VehicleSection from "./vehicle-section.vue";

interface IFirstPageProps {
    firstPageModel: FirstPageModel | undefined;
}

const props = defineProps<IFirstPageProps>();

console.log("FirstPageModel:", props.firstPageModel);
</script>