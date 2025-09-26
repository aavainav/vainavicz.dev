<template>
    <FormSection>
        <div class="row row-cols-3 g-0">
            <FieldString :fieldModel="props.sectionModel?.sectionNumber" :borderOptions="['border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.description" :borderOptions="['border-end-0', 'border-bottom-0']" />
            <FieldBoolean :fieldModel="props.sectionModel?.courtAppearanceRequiredYes" :borderOptions="['border-end-0', 'border-bottom-0']" />
            <FieldBoolean :fieldModel="props.sectionModel?.courtAppearanceRequiredNo" :borderOptions="['border-end-0', 'border-bottom-0']" />
        </div>
        <div class="row row-cols-4 g-0">
            <FieldString :fieldModel="props.sectionModel?.dateOfViolation" :borderOptions="['border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.timeOfViolation" :borderOptions="['border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.scPoints" :borderOptions="['border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.bloodAlcoholLevel" :borderOptions="['border-end-0', 'border-bottom-0']" />
        </div>
    </FormSection>
</template> 

<script setup lang="ts">
import { FieldBoolean, FieldString, FormSection } from "@forms/core";
import { ViolationSectionModel } from "../../models/front-page/violation-section";

interface IViolationSectionProps {
    sectionModel: ViolationSectionModel | undefined;
}

const props = defineProps<IViolationSectionProps>();
</script>