<template>
    <FormSection>
        <div class="row row-cols-4 g-0">
            <FieldString :fieldModel="props.sectionModel?.location" :borderOptions="['border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.county" :borderOptions="['border-end-0', 'border-bottom-0']" />
        </div>
    </FormSection>
</template> 

<script setup lang="ts">
import { FieldString, FormSection } from "@forms/core";
import { ViolationLocationSectionModel } from "../../models/front-page/violation-location-section";

interface IViolationLocationSectionProps {
    sectionModel: ViolationLocationSectionModel | undefined;
}

const props = defineProps<IViolationLocationSectionProps>();
</script>