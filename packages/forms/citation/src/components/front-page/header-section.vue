<template>
    <FormSection>
        <div class="container-fluid">
            <div class="border border-bottom-0 border-dark text-center">
                <h5>UNIFORM TRAFFIC TICKET</h5>
                <h6 class="mb-0">STATE OF SOUTH CAROLINA</h6>
                <h6 class="mb-0">VERSUS</h6>
            </div>
        </div>
    </FormSection>
</template> 

<script setup lang="ts">
// @name HeaderSection
import { FormSection } from "@forms/core";
import { HeaderSectionModel } from "../../models/front-page/header-section";

interface IHeaderSectionProps {
    sectionModel: HeaderSectionModel | undefined;
}

const props = defineProps<IHeaderSectionProps>();
</script>