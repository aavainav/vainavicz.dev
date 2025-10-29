<template>
    <f-page>
        <agency-section :agency-section="props.firstPage.getAgencySection()" />
        <person-section :person-section="props.firstPage.getPersonSection()" />
        <vehicle-section :vehicle-section="props.firstPage.getVehicleSection()" />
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