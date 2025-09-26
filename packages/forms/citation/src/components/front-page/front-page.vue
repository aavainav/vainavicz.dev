<template>
    <Page :page="props.frontPageModel" :formType="FormType.Citation">
        <HeaderSection :sectionModel="props.frontPageModel?.headerSection" />
        <ViolatorSection :sectionModel="props.frontPageModel?.violatorSection" />
        <VehicleSection :sectionModel="props.frontPageModel?.vehicleSection" />
        <OwnerSection :sectionModel="props.frontPageModel?.ownerSection" />
        <CourtSection :sectionModel="props.frontPageModel?.courtSection" />
        <ViolationSection :sectionModel="props.frontPageModel?.violationSection" />
        <ViolationLocationSection :sectionModel="props.frontPageModel?.violationLocationSection" />
        <ArrestingOfficerSection :sectionModel="props.frontPageModel?.arrestingOfficerSection" />
        <FooterSection :sectionModel="props.frontPageModel?.footerSection" />
    </Page>
</template>

<script setup lang="ts">
import { FormType } from "@forms/core";
import { Page } from "@forms/core";
import { FrontPageModel } from "../../models/front-page/front-page";

import HeaderSection from "./header-section.vue";
import ViolatorSection from "./violator-section.vue";
import VehicleSection from "./vehicle-section.vue";
import OwnerSection from "./owner-section.vue";
import CourtSection from "./court-section.vue";
import ViolationSection from "./violation-section.vue";
import ViolationLocationSection from "./violation-location-section.vue";
import ArrestingOfficerSection from "./arresting-officer-section.vue";
import FooterSection from "./footer-section.vue";

interface IFrontPageProps {
    frontPageModel: FrontPageModel | undefined;
}

const props = defineProps<IFrontPageProps>();
</script>