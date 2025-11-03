<template>
    <FormSection>
        <div class="row row-cols-3 g-0">
            <FieldString :fieldModel="props.sectionModel?.name" :borderOptions="['border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.rank" :borderOptions="['border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.sccjaOfficerNumber" :borderOptions="['border-end-0', 'border-bottom-0']" />
        </div>
        <div class="row row-cols-3 g-0">
            <FieldString :fieldModel="props.sectionModel?.bailDeposited" :borderOptions="['border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.dateOfArrest" :borderOptions="['border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.bondAmountRequested" :borderOptions="['border-end-0', 'border-bottom-0']" />
        </div>
    </FormSection>
</template> 

<script setup lang="ts">
import { FieldString, FormSection } from "@forms/core";
import { ArrestingOfficerSectionModel } from "../../models/front-page/arresting-officer-section";

interface IArrestingOfficerSectionProps {
    sectionModel: ArrestingOfficerSectionModel | undefined;
}

const props = defineProps<IArrestingOfficerSectionProps>();
</script>