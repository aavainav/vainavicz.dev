<template>
    <f-page>
        <header-section :section="props.frontPage.getHeaderSection()" />
        <violator-section :section="props.frontPage.getViolatorSection()" />
        <ViolationSection :section="props.frontPage.getViolationSection()" />
        <!-- <VehicleSection :section="props.frontPageModel?.vehicleSection" />
        <OwnerSection :section="props.frontPageModel?.ownerSection" />
        <CourtSection :section="props.frontPageModel?.courtSection" />
        
        <ViolationLocationSection :section="props.frontPageModel?.violationLocationSection" />
        <ArrestingOfficerSection :section="props.frontPageModel?.arrestingOfficerSection" />
        <FooterSection :section="props.frontPageModel?.footerSection" /> -->
    </f-page>
</template>

<script setup lang="ts">
import { FPage } from "@forms/core";
import { FrontPageModel } from "../../models/front-page/front-page";

import HeaderSection from "./header-section.vue";
import ViolatorSection from "./violator-section.vue";
import ViolationSection from "./violation-section.vue";

/* import VehicleSection from "./vehicle-section.vue";
import OwnerSection from "./owner-section.vue";
import CourtSection from "./court-section.vue";
import ViolationLocationSection from "./violation-location-section.vue";
import ArrestingOfficerSection from "./arresting-officer-section.vue";
import FooterSection from "./footer-section.vue"; */

interface IFrontPageProps {
    frontPage: FrontPageModel;
}

const props = defineProps<IFrontPageProps>();
</script>