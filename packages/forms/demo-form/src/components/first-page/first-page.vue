<template>
    <page :pageId="firstPageModel?.id">
        <h1>First Page</h1>
        <header-section :sectionModel="props.firstPageModel?.sections.get('headerSection')" />
        <person-section :sectionModel="props.firstPageModel?.sections.get('personSection')" />
        <!-- <vehicle-section :sectionModel="props.firstPageModel?.sections.get('vehicleSection')" /> -->
    </page>
</template>

<script setup lang="ts">
import { FirstPageModel } from "../../models/first-page/first-page";

import { Page } from "@forms/core";

import HeaderSection from "./header-section.vue";
import PersonSection from "./person-section.vue";
//import VehicleSection from "./vehicle-section.vue";

interface IFirstPageProps {
    firstPageModel: FirstPageModel | undefined;
}

const props = defineProps<IFirstPageProps>();
</script>