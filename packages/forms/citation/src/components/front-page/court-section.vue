<template>
    <FormSection>
        <div class="row g-0">
            <FieldString :fieldModel="props.sectionModel?.courtName" :borderOptions="['border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.streetAddress" :borderOptions="['border-end-0', 'border-bottom-0']" />
            
        </div>
        <div class="row row-cols-2 g-0">
            <FieldString :fieldModel="props.sectionModel?.dateOfTrial" :borderOptions="['border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.timeOfTrial" :borderOptions="['border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.city" :borderOptions="['border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.state" :borderOptions="['border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.zipCode" :borderOptions="['border-end-0', 'border-bottom-0']" />
        </div>
    </FormSection>
</template> 

<script setup lang="ts">
import { FieldString, FormSection } from "@forms/core";
import { CourtSectionModel } from "../../models/front-page/court-section";

interface ICourtSectionProps {
    sectionModel: CourtSectionModel | undefined;
}

const props = defineProps<ICourtSectionProps>();
</script>