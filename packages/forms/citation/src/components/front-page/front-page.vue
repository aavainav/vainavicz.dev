<template>
    <Page :page="props.frontPageModel" :formType="FormType.citation">
        <h1>Front Page</h1>
        <HeaderSection :sectionModel="props.frontPageModel?.sections.find(section => section.name === 'headerSection')" />
        <PersonSection :sectionModel="props.frontPageModel?.sections.find(section => section.name === 'personSection')" />
        <VehicleSection :sectionModel="props.frontPageModel?.sections.find(section => section.name === 'vehicleSection')" />
    </Page>
</template>

<script setup lang="ts">
import { FormType } from "@forms/core";
import { Page } from "@forms/core";
import { FrontPageModel } from "../../models/front-page/front-page";

import HeaderSection from "./header-section.vue";
import PersonSection from "./person-section.vue";
import VehicleSection from "./vehicle-section.vue";

interface IFrontPageProps {
    frontPageModel: FrontPageModel | undefined;
}

const props = defineProps<IFrontPageProps>();
</script>