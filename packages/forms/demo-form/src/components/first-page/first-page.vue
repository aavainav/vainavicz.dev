<template>
    <Page :pageId="firstPageModel?.id" :formType="FormType.crash">
        <h1>First Page</h1>
        <HeaderSection :sectionModel="props.firstPageModel?.sections.find(section => section.name === 'headerSection')" />
        <PersonSection :sectionModel="props.firstPageModel?.sections.find(section => section.name === 'personSection')" />
        <VehicleSection :sectionModel="props.firstPageModel?.sections.find(section => section.name === 'vehicleSection')" />
    </Page>
</template>

<script setup lang="ts">
import { FormType } from "@forms/core";
import { Page } from "@forms/core";
import { FirstPageModel } from "../../models/first-page/first-page";

import HeaderSection from "./header-section.vue";
import PersonSection from "./person-section.vue";
import VehicleSection from "./vehicle-section.vue";

interface IFirstPageProps {
    firstPageModel: FirstPageModel | undefined;
}

const props = defineProps<IFirstPageProps>();
</script>