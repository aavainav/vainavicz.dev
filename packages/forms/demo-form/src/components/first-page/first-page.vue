<template>
    <f-page :page="props.firstPage">
        <agency-section :agency-section="props.firstPage.getAgencySection()" />
        <f-person-dropzone :dropzone="props.firstPage.getDropzone('first-page-person-dropzone')">
            <person-section :person-section="props.firstPage.getPersonSection()" />
        </f-person-dropzone>
        <f-vehicle-dropzone :dropzone="props.firstPage.getDropzone('first-page-vehicle-dropzone')">
            <vehicle-section :vehicle-section="props.firstPage.getVehicleSection()" />
        </f-vehicle-dropzone>
    </f-page>
</template>

<script setup lang="ts">
import { FPage, FPersonDropzone, FVehicleDropzone } from "@forms/core";
import { FirstPageModel } from "../../models/first-page/first-page";

import AgencySection from "./agency-section.vue";
import PersonSection from "./person-section.vue";
import VehicleSection from "./vehicle-section.vue";


interface IFirstPageProps {
    firstPage: FirstPageModel;
}

const props = defineProps<IFirstPageProps>();
</script>