<template>
    <FormSection>
        <div class="row row-cols-3 g-0">
            <FieldString :fieldModel="props.sectionModel?.firstName" :borderOptions="['border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.middleName" :borderOptions="['border-start-0', 'border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.lastName" :borderOptions="['border-start-0', 'border-bottom-0']" />
        </div>
        <div class="row row-cols g-0">
            <FieldString :fieldModel="props.sectionModel?.streetAddress" :borderOptions="['border-bottom-0']" />
        </div>
        <div class="row g-0">
            <!-- TODO: Setting cols shouldn't be set in the border options. Find another way -->
            <FieldString :fieldModel="props.sectionModel?.city" :borderOptions="['col-8', 'border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.state" :borderOptions="['col-2', 'border-start-0', 'border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.zipCode" :borderOptions="['col-2', 'border-start-0', 'border-bottom-0']" />
        </div>
        <div class="row g-0">   
            <FieldString :fieldModel="props.sectionModel?.driverLicenseState" :borderOptions="['col-2', 'border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.driverLicenseNumber" :borderOptions="['col-6', 'border-start-1', 'border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.driverLicenseClass" :borderOptions="['col-2', 'border-end-0', 'border-bottom-0']" />
            <div class="col-2 border border-bottom-0 border-dark">
                <span class="fs-6">CDL</span>
                <div class="d-flex justify-content-evenly">
                    <FieldBoolean :fieldModel="props.sectionModel?.commercialDriverLicenseYes" :borderOptions="['border-0']" />
                    <FieldBoolean :fieldModel="props.sectionModel?.commercialDriverLicenseNo" :borderOptions="['border-0']" />
                </div>
            </div>
        </div>
        <div class="row g-0">
            <FieldDropdown :fieldModel="props.sectionModel?.race" :borderOptions="['col-2', 'border-end-0', 'border-bottom-0']" />
            <FieldDropdown :fieldModel="props.sectionModel?.sex" :borderOptions="['col-1', 'border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.dateOfBirth" :borderOptions="['col-3', 'border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.height" :borderOptions="['col-1', 'border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.weight" :borderOptions="['col-1', 'border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.hairColor" :borderOptions="['col-2', 'border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.eyeColor" :borderOptions="['col-2', 'border-bottom-0']" />
        </div>
    </FormSection>
</template>

<script setup lang="ts">
// @name ViolatorSection
import {
    FieldBoolean,
    FieldDropdown,
    FieldString,
    FormSection } from "@forms/core";
import { ViolatorSectionModel } from "../../models/front-page/violator-section";

interface IViolatorSectionProps {
    sectionModel: ViolatorSectionModel | undefined;
}

const props = defineProps<IViolatorSectionProps>();
</script>

<style scoped>
.fs-6 {
    font-size: 0.65rem !important;
}
</style>