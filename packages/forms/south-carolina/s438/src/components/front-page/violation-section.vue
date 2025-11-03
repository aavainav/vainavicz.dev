<template>
    <FormSection>
        <div class="row g-0">
            <FieldString :fieldModel="props.sectionModel?.sectionNumber" :borderOptions="['col-4', 'border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.description" :borderOptions="['col-8', 'border-bottom-0']" />
            <div class="d-flex align-items-center border border-2 border-bottom-0 border-end-0">
                <FieldBoolean :fieldModel="props.sectionModel?.courtAppearanceRequiredYes" :borderOptions="['border-end-0', 'border-bottom-0']" />
                <FieldBoolean :fieldModel="props.sectionModel?.courtAppearanceRequiredNo" :borderOptions="['border-end-0', 'border-bottom-0']" />
            </div>
        </div>
        <div class="row row-cols-4 g-0">
            <FieldString :fieldModel="props.sectionModel?.dateOfViolation" :borderOptions="['col-4', 'border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.timeOfViolation" :borderOptions="['col-4', 'border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.scPoints" :borderOptions="['col-2', 'border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.bloodAlcoholLevel" :borderOptions="['col-2', 'border-end-0', 'border-bottom-0']" />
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