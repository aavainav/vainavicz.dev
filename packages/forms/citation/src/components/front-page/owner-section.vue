<template>
    <FormSection>
        <div class="row row-cols-3 g-0">
            <FieldString :fieldModel="props.sectionModel?.firstName" :borderOptions="['border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.middleName" :borderOptions="['border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.lastName" :borderOptions="['border-end-0', 'border-bottom-0']" />
        </div>
        <div class="row row-cols-4 g-0">
            <FieldString :fieldModel="props.sectionModel?.streetAddress" :borderOptions="['border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.city" :borderOptions="['border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.state" :borderOptions="['border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.zipCode" :borderOptions="['border-end-0', 'border-bottom-0']" />
        </div>
    </FormSection>
</template> 

<script setup lang="ts">
import { FieldString, FormSection } from "@forms/core";
import { OwnerSectionModel } from "../../models/front-page/owner-section";

interface IOwnerSectionProps {
    sectionModel: OwnerSectionModel | undefined;
}

const props = defineProps<IOwnerSectionProps>();
</script>