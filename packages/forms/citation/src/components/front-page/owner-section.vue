<template>
    <FormSection>
        <div class="row g-0">
            <FieldString :fieldModel="props.sectionModel?.firstName" :borderOptions="['col-6', 'border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.middleName" :borderOptions="['col-2', 'border-start-0', 'border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.lastName" :borderOptions="['col-4', 'border-start-0', 'border-bottom-0']" />
        </div>
        <div class="row g-0">
            <FieldString :fieldModel="props.sectionModel?.streetAddress" :borderOptions="['col-6', 'border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.city" :borderOptions="['col-2', 'border-start-0', 'border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.state" :borderOptions="['col-2', 'border-start-0', 'border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.zipCode" :borderOptions="['col-2', 'border-start-0', 'border-bottom-0']" />
        </div>
        <div class="row g-0">
            <div class="col-12 text-center border border-dark border-bottom-0">
                <small class="fw-bold">YOU ARE SUMMONED TO APPEAR BEFORE THE TRIAL COURT</small>
            </div>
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