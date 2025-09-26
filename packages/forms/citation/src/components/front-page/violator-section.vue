<template>
    <FormSection>
        <div class="row row-cols-3 g-0">
            <FieldString :fieldModel="firstNameField" :borderOptions="['border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="middleNameField" :borderOptions="['border-start-0', 'border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="lastNameField" :borderOptions="['border-start-0', 'border-bottom-0']" />
        </div>
        <div class="row row-cols g-0">
            <FieldString :fieldModel="streetAddressField" :borderOptions="['border-bottom-0']" />
        </div>
        <div class="row g-0">
            <!-- TODO: Setting cols shouldn't be set in the border options. Find another way -->
            <FieldString :fieldModel="cityField" :borderOptions="['col-8', 'border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="stateField" :borderOptions="['col-2', 'border-start-0', 'border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="zipCodeField" :borderOptions="['col-2', 'border-start-0', 'border-bottom-0']" />
        </div>
        <div class="row row-cols-4 g-0">   
            <FieldString :fieldModel="driverLicenseStateField" :borderOptions="['border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="driverLicenseNumberField" />
            <FieldString :fieldModel="driverLicenseClassField" />
            <div class="border">
                <span class="fs-6">CDL</span>
                <div class="d-flex justify-content-evenly">
                    <FieldBoolean :fieldModel="commercialDriverLicenseYesField" :borderOptions="['border-0']" />
                    <FieldBoolean :fieldModel="commercialDriverLicenseNoField" :borderOptions="['border-0']" />
                </div>
            </div>
        </div>
        <div class="row row-cols-7 g-0">
            <FieldDropdown :fieldModel="raceField" />
            <FieldDropdown :fieldModel="sexField" :borderOptions="['border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="dateOfBirthField" />
            <FieldString :fieldModel="heightField" />
            <FieldString :fieldModel="weightField" />
            <FieldString :fieldModel="hairColorField" />
            <FieldString :fieldModel="eyeColorField" />
        </div>
    </FormSection>
</template>

<script setup lang="ts">
// @name ViolatorSection
import {
    FieldBoolean,
    FieldDropdown,
    FieldModel, 
    FieldString, 
    FieldType, 
    FormSection } from "@forms/core";
import { ViolatorSectionModel } from "../../models/front-page/violator-section";

interface IViolatorSectionProps {
    sectionModel: ViolatorSectionModel | undefined;
}

const props = defineProps<IViolatorSectionProps>();
</script>