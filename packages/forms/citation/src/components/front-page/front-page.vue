<template>
    <Page :page="props.frontPageModel" :formType="FormType.Citation">
        <HeaderSection :sectionModel="props.frontPageModel?.sections.find(section => section.name === 'headerSection')" />
        <ViolatorSection :sectionModel="props.frontPageModel?.sections.find(section => section.name === 'violatorSection')" />
        <VehicleSection :sectionModel="props.frontPageModel?.sections.find(section => section.name === 'vehicleSection')" />
    </Page>
</template>

<script setup lang="ts">
import { FormType } from "@forms/core";
import { Page } from "@forms/core";
import { FrontPageModel } from "../../models/front-page/front-page";

import HeaderSection from "./header-section.vue";
import ViolatorSection from "./violator-section.vue";
import VehicleSection from "./vehicle-section.vue";

interface IFrontPageProps {
    frontPageModel: FrontPageModel | undefined;
}

const props = defineProps<IFrontPageProps>();
</script>