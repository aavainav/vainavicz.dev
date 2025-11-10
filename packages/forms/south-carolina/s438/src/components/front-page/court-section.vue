<template>
    <f-section>
        <f-form-stack-panel direction="horizontal">
            <f-field-control class="w-100" :label="courtName.label" name="courtNameLabel" :label-for="courtName.id" :border-edges="['left', 'top']">
                <f-field-input :id="courtName.id" :name="courtName.name" v-model:value="courtName.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="streetAddress.label" name="streetAddressLabel" :label-for="streetAddress.id" :border-edges="['left', 'top']">
                <f-field-input :id="streetAddress.id" :name="streetAddress.name" v-model:value="streetAddress.value" />
            </f-field-control>
        </f-form-stack-panel>
        <f-form-stack-panel direction="horizontal">
            <f-field-control class="w-100" :label="dateOfTrial.label" name="dateOfTrialLabel" :label-for="dateOfTrial.id" :border-edges="['left', 'top']">
                <f-field-input :id="dateOfTrial.id" :name="dateOfTrial.name" v-model:value="dateOfTrial.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="timeOfTrial.label" name="timeOfTrialLabel" :label-for="timeOfTrial.id" :border-edges="['left', 'top']">
                <f-field-input :id="timeOfTrial.id" :name="timeOfTrial.name" v-model:value="timeOfTrial.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="city.label" name="cityLabel" :label-for="city.id" :border-edges="['left', 'top']">
                <f-field-input :id="city.id" :name="city.name" v-model:value="city.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="state.label" name="stateLabel" :label-for="state.id" :border-edges="['left', 'top']">
                <f-field-input :id="state.id" :name="state.name" v-model:value="state.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="zipCode.label" name="zipCodeLabel" :label-for="zipCode.id" :border-edges="['left', 'top']">
                <f-field-input :id="zipCode.id" :name="zipCode.name" v-model:value="zipCode.value" />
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
import { CourtSectionModel } from "../../models/front-page/court-section";

interface ICourtSectionProps {
    section: CourtSectionModel;
}

const props = defineProps<ICourtSectionProps>();
const courtName = props.section.getCourtName();
const streetAddress = props.section.getStreetAddress();
const dateOfTrial = props.section.getDateOfTrial();
const timeOfTrial = props.section.getTimeOfTrial();
const city = props.section.getCity();
const state = props.section.getState();
const zipCode = props.section.getZipCode();
</script>