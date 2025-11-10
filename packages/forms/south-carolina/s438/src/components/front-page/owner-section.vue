<template>
    <f-section>
        <f-form-stack-panel direction="horizontal">
            <f-field-control class="w-100" :label="firstName.label" name="firstNameLabel" :label-for="firstName.id" :border-edges="['left', 'top']">
                <f-field-input :id="firstName.id" :name="firstName.name" v-model:value="firstName.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="middleName.label" name="middleNameLabel" :label-for="middleName.id" :border-edges="['left', 'top']">
                <f-field-input :id="middleName.id" :name="middleName.name" v-model:value="middleName.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="lastName.label" name="lastNameLabel" :label-for="lastName.id" :border-edges="['left', 'top']">
                <f-field-input :id="lastName.id" :name="lastName.name" v-model:value="lastName.value" />
            </f-field-control>
        </f-form-stack-panel>
        <f-form-stack-panel direction="horizontal">
            <f-field-control class="w-100" :label="streetAddress.label" name="streetAddressLabel" :label-for="streetAddress.id" :border-edges="['left', 'top']">
                <f-field-input :id="streetAddress.id" :name="streetAddress.name" v-model:value="streetAddress.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="city.label" name="cityLabel" :label-for="city.id" :border-edges="['left', 'top']">
                <f-field-input :id="city.id" :name="city.name" v-model:value="city.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="state.label" name="stateLabel" :label-for="state.id" :border-edges="['left', 'top']">
                <f-field-input :id="state.id" :name="state.name" v-model:value="state.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="zipCode.label" name="zipCodeLabel" :label-for="zipCode.id" :border-edges="['left', 'top', 'right']">
                <f-field-input :id="zipCode.id" :name="zipCode.name" v-model:value="zipCode.value" />
            </f-field-control>
        </f-form-stack-panel>
        <div class="row g-0">
            <div class="col-12 text-center border border-dark border-bottom-0">
                <small class="fw-bold">YOU ARE SUMMONED TO APPEAR BEFORE THE TRIAL COURT</small>
            </div>
        </div>
    </f-section>
</template> 

<script setup lang="ts">
import {
    FFieldControl,
    FFieldInput,
    FFormStackPanel,
    FSection } from "@forms/core";
import { OwnerSectionModel } from "../../models/front-page/owner-section";

interface IOwnerSectionProps {
    section: OwnerSectionModel;
}

const props = defineProps<IOwnerSectionProps>();
const firstName = props.section.getFirstName();
const middleName = props.section.getMiddleName();
const lastName = props.section.getLastName();
const streetAddress = props.section.getStreetAddress();
const city = props.section.getCity();
const state = props.section.getState();
const zipCode = props.section.getZipCode();
</script>