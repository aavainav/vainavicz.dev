<template>
    <f-page :page="props.frontPage" :form-manager="props.formManager">
        <header-section :section="props.frontPage.getHeaderSection()" />
        <f-dropzone :dropzone="props.frontPage.getDropzone('front-page-violator-dropzone')" type="person">
            <violator-section :section="props.frontPage.getViolatorSection()" />
        </f-dropzone>
        <violation-section :section="props.frontPage.getViolationSection()" />
        <f-dropzone :dropzone="props.frontPage.getDropzone('front-page-vehicle-dropzone')" type="vehicle">
            <vehicle-section :section="props.frontPage.getVehicleSection()" />
        </f-dropzone>
        <f-dropzone :dropzone="props.frontPage.getDropzone('front-page-owner-dropzone')" type="person">
            <owner-section :section="props.frontPage.getOwnerSection()" />
        </f-dropzone>
        <f-form-stack-panel direction="horizontal" class="row g-0">
            <div class="col-12 text-center border border-dark border-bottom-0">
                <small class="fw-bold">YOU ARE SUMMONED TO APPEAR BEFORE THE TRIAL COURT</small>
            </div>
        </f-form-stack-panel>
        <court-section :section="props.frontPage.getCourtSection()" />
        <violation-location-section :section="props.frontPage.getViolationLocationSection()" />
        <arresting-officer-section :section="props.frontPage.getArrestingOfficerSection()" />
        <footer-section :section="props.frontPage.getFooterSection()" />
    </f-page>
</template>

<script setup lang="ts">
import { FPage, FDropzone, FFormStackPanel, FormManager, FormModel } from "@forms/core";
import { FrontPageModel } from "../../models/front-page/front-page";

import HeaderSection from "./header-section.vue";
import ViolatorSection from "./violator-section.vue";
import ViolationSection from "./violation-section.vue";
import VehicleSection from "./vehicle-section.vue";
import OwnerSection from "./owner-section.vue";
import CourtSection from "./court-section.vue";
import ViolationLocationSection from "./violation-location-section.vue";
import ArrestingOfficerSection from "./arresting-officer-section.vue";
import FooterSection from "./footer-section.vue";

interface IFrontPageProps {
    frontPage: FrontPageModel;
    formManager: FormManager<FormModel>;
}

const props = defineProps<IFrontPageProps>();
</script>