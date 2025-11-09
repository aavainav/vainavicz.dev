<template>
    <f-page :page="props.secondPage">
        <agency-section :agency-section="props.secondPage.getAgencySection()" />
        <violation-section :violation-section="props.secondPage.getViolationSection()" />
    </f-page>
</template>

<script setup lang="ts">
import { FPage } from "@forms/core";
import { SecondPageModel } from "../../models/second-page/second-page";

import AgencySection from "./agency-section.vue";
import ViolationSection from "./violation-section.vue";


interface ISecondPageProps {
    secondPage: SecondPageModel;
}

const props = defineProps<ISecondPageProps>();
</script>