<template>
    <f-page>
        <agency-section :model="props.firstPage.getAgencySection()" />
    </f-page>
</template>

<script setup lang="ts">
import { FPage } from "@forms/core";
import { FirstPageModel } from "../../models/first-page/first-page";

import AgencySection from "./agency-section.vue";

interface IFirstPageProps {
    firstPage: FirstPageModel;
}

const props = defineProps<IFirstPageProps>();
</script>