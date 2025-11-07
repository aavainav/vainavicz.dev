<template>
    <f-page>
        <agency-section :agency-section="props.firstPage.getAgencySection()" />
        <f-person-dropzone :dropzone="props.firstPage.getDropzone(FirstPagePersonDropzone.name)">
            <person-section :person-section="props.firstPage.getPersonSection()" />
        </f-person-dropzone>
        <f-vehicle-dropzone :dropzone="props.firstPage.getDropzone(FirstPageVehicleDropzone.name)">
            <vehicle-section :vehicle-section="props.firstPage.getVehicleSection()" />
        </f-vehicle-dropzone>
    </f-page>
</template>

<script setup lang="ts">
import { FPage, FPersonDropzone, FVehicleDropzone } from "@forms/core";
import { FirstPageModel } from "../../models/first-page/first-page";
import { FirstPagePersonDropzone } from "../../models/first-page/dropzones/first-page-person-dropzone";
import { FirstPageVehicleDropzone } from "../../models/first-page/dropzones/first-page-vehicle-dropzone";

import AgencySection from "./agency-section.vue";
import PersonSection from "./person-section.vue";
import VehicleSection from "./vehicle-section.vue";


interface IFirstPageProps {
    firstPage: FirstPageModel;
}

const props = defineProps<IFirstPageProps>();
</script>