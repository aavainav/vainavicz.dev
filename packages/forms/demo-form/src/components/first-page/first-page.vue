<template>
    <div>
        <agency-section :agency-section="props.firstPage.getAgencySection()" />
        <f-dropzone :dropzone="props.firstPage.getDropzone('first-page-person-dropzone')" type="person">
            <person-section :person-section="props.firstPage.getPersonSection()" />
        </f-dropzone>
        <f-dropzone :dropzone="props.firstPage.getDropzone('first-page-vehicle-dropzone')" type="vehicle">
            <vehicle-section :vehicle-section="props.firstPage.getVehicleSection()" />
        </f-dropzone>
    </div>
</template>

<script setup lang="ts">
import { FDropzone } from "@forms/core";
import { FirstPageModel } from "../../models/first-page/first-page";

import AgencySection from "./agency-section.vue";
import PersonSection from "./person-section.vue";
import VehicleSection from "./vehicle-section.vue";


interface IFirstPageProps {
    firstPage: FirstPageModel;
}

const props = defineProps<IFirstPageProps>();
</script>