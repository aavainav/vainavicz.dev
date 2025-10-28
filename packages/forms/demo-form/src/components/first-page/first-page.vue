<template>
    <f-page>
        <agency-section :model="props.firstPage.getAgencySection()" />
        <person-section :model="props.firstPage.getPersonSection()" />
        <vehicle-section :model="props.firstPage.getVehicleSection()" />
    </f-page>
</template>

<script setup lang="ts">
import { FPage } from "@forms/core";
import { FirstPageModel } from "../../models/first-page/first-page";

import AgencySection from "./agency-section.vue";
import PersonSection from "./person-section.vue";
import VehicleSection from "./vehicle-section.vue";

interface IFirstPageProps {
    firstPage: FirstPageModel;
}

const props = defineProps<IFirstPageProps>();
</script>