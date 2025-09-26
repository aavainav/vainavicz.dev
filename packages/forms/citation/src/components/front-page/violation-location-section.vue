<template>
    <FormSection>
        <div class="row g-0">
            <FieldString :fieldModel="props.sectionModel?.location" :borderOptions="['col-10', 'border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.county" :borderOptions="['col-2', 'border-end-0', 'border-bottom-0']" />
        </div>
        <div class="row row-cols-3 g-0">
            <FieldString :fieldModel="props.sectionModel?.latitude" :borderOptions="['border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.longitude" :borderOptions="['border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.city" :borderOptions="['border-end-0', 'border-bottom-0']" />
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