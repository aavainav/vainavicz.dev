<template>
    <f-section>
        <div class="border border-bottom-0 border-dark text-center">
            <h4>UNIFORM TRAFFIC TICKET</h4>
            <h6 class="mb-0">STATE OF SOUTH CAROLINA</h6>
            <h6 class="mb-0">VERSUS</h6>
        </div>
    </f-section>
</template> 

<script setup lang="ts">
// @name HeaderSection
import { FSection } from "@forms/core";
import { HeaderSectionModel } from "../../models/front-page/header-section";

interface IHeaderSectionProps {
    section: HeaderSectionModel;
}

defineProps<IHeaderSectionProps>();
</script>