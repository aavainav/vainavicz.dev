<template>
    <page :pageId="firstPageModel.id">
        <h1>First Page</h1>
        <header-section :sectionModel="firstPageModel.sections.headerSection" />
        <person-section :sectionModel="firstPageModel.sections.personSection" />
        <vehicle-section :sectionModel="firstPageModel.sections.vehicleSection" />
    </page>
</template>

<script setup lang="ts">
import { FirstPageModel } from "../../models/first-page/first-page";

import { Page } from "@forms/core";

import HeaderSection from "./header-section.vue";
import PersonSection from "./person-section.vue";
import VehicleSection from "./vehicle-section.vue";

interface IFirstPageProps {
    firstPageModel: FirstPageModel;
}

defineProps<IFirstPageProps>();
</script>