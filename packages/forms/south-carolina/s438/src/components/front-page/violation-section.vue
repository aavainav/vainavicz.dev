<template>
    <f-section>
        <f-form-stack-panel direction="horizontal">
            <f-field-control class="w-100" :label="sectionNumber.label" name="sectionNumberLabel" :label-for="sectionNumber.id" :border-edges="['left', 'top']">
                <f-field-input :id="sectionNumber.id" :name="sectionNumber.name" v-model:value="sectionNumber.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="description.label" name="descriptionLabel" :label-for="description.id" :border-edges="['left', 'top']">
                <f-field-input :id="description.id" :name="description.name" v-model:value="description.value" />
            </f-field-control>
            <!-- <div class="d-flex align-items-center border border-2 border-bottom-0 border-end-0">
                <FieldBoolean :fieldModel="props.sectionModel?.courtAppearanceRequiredYes" :borderOptions="['border-end-0', 'border-bottom-0']" />
                <FieldBoolean :fieldModel="props.sectionModel?.courtAppearanceRequiredNo" :borderOptions="['border-end-0', 'border-bottom-0']" />
            </div> -->
        </f-form-stack-panel>
        <f-form-stack-panel direction="horizontal">
            <f-field-control class="w-100" :label="dateOfViolation.label" name="dateOfViolationLabel" :label-for="dateOfViolation.id" :border-edges="['left', 'top']">
                <f-field-input :id="dateOfViolation.id" :name="dateOfViolation.name" v-model:value="dateOfViolation.value" :disabled="dateOfViolation.getIsEnabled()" />
            </f-field-control>
            <f-field-control class="w-100" :label="timeOfViolation.label" name="timeOfViolationLabel" :label-for="timeOfViolation.id" :border-edges="['left', 'top']">
                <f-field-input :id="timeOfViolation.id" :name="timeOfViolation.name" v-model:value="timeOfViolation.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="scPoints.label" name="scPointsLabel" :label-for="scPoints.id" :border-edges="['left', 'top']">
                <f-field-input :id="scPoints.id" :name="scPoints.name" v-model:value="scPoints.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="bloodAlcoholLevel.label" name="bloodAlcoholLevelLabel" :label-for="bloodAlcoholLevel.id" :border-edges="['left', 'top']">
                <f-field-input :id="bloodAlcoholLevel.id" :name="bloodAlcoholLevel.name" v-model:value="bloodAlcoholLevel.value" />
            </f-field-control>
        </f-form-stack-panel>
    </f-section>
</template> 

<script setup lang="ts">
import {
    FFieldControl,
    FFieldInput,
    FFormStackPanel,
    FSection } from "@forms/core";
import { ViolationSectionModel } from "../../models/front-page/violation-section";

interface IViolationSectionProps {
    section: ViolationSectionModel;
}

const props = defineProps<IViolationSectionProps>();
const sectionNumber = props.section.getSectionNumber();
const description = props.section.getDescription();
/* const courtAppearanceRequiredYes = props.section.getCourtAppearanceRequiredYes();
const courtAppearanceRequiredNo = props.section.getCourtAppearanceRequiredNo(); */
const dateOfViolation = props.section.getDateOfViolation();
const timeOfViolation = props.section.getTimeOfViolation();
const scPoints = props.section.getScPoints();
const bloodAlcoholLevel = props.section.getBloodAlcoholLevel();
</script>