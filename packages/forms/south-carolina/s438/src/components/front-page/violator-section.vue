<template>
    <f-section>
        <f-form-stack-panel direction="horizontal">
            <f-field-control class="w-100" :label="firstName.label" name="firstNameLabel" :label-for="firstName.id" :border-edges="['left', 'top']">
                <f-field-input :id="firstName.id" :name="firstName.name" v-model:value="firstName.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="middleName.label" name="middleNameLabel" :label-for="middleName.id" :border-edges="['left', 'top']">
                <f-field-input :id="middleName.id" :name="middleName.name" v-model:value="middleName.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="lastName.label" name="lastNameLabel" :label-for="lastName.id" :border-edges="['left', 'top', 'right']">
                <f-field-input :id="lastName.id" :name="lastName.name" v-model:value="lastName.value" />
            </f-field-control>
        </f-form-stack-panel>
        <f-form-stack-panel direction="horizontal">
            <f-field-control class="w-100" :label="streetAddress.label" name="streetAddressLabel" :label-for="streetAddress.id" :border-edges="['left', 'top', 'right']">
                <f-field-input :id="streetAddress.id" :name="streetAddress.name" v-model:value="streetAddress.value" />
            </f-field-control>
        </f-form-stack-panel>
        <f-form-stack-panel direction="horizontal">
            <f-field-control class="w-100" :label="city.label" name="cityLabel" :label-for="city.id" :border-edges="['left', 'top', 'right']">
                <f-field-input :id="city.id" :name="city.name" v-model:value="city.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="state.label" name="stateLabel" :label-for="state.id" :border-edges="['left', 'top', 'right']">
                <f-field-input :id="state.id" :name="state.name" v-model:value="state.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="zipCode.label" name="zipCodeLabel" :label-for="zipCode.id" :border-edges="['left', 'top', 'right']">
                <f-field-input :id="zipCode.id" :name="zipCode.name" v-model:value="zipCode.value" />
            </f-field-control>
        </f-form-stack-panel>
        <f-form-stack-panel direction="horizontal">
            <f-field-control class="w-100" :label="driverLicenseState.label" name="driverLicenseStateLabel" :label-for="driverLicenseState.id" :border-edges="['left', 'top', 'right']">
                <f-field-input :id="driverLicenseState.id" :name="driverLicenseState.name" v-model:value="driverLicenseState.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="driverLicenseNumber.label" name="driverLicenseNumberLabel" :label-for="driverLicenseNumber.id" :border-edges="['left', 'top', 'right']">
                <f-field-input :id="driverLicenseNumber.id" :name="driverLicenseNumber.name" v-model:value="driverLicenseNumber.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="driverLicenseClass.label" name="driverLicenseClassLabel" :label-for="driverLicenseClass.id" :border-edges="['left', 'top', 'right']">
                <f-field-input :id="driverLicenseClass.id" :name="driverLicenseClass.name" v-model:value="driverLicenseClass.value" />
            </f-field-control>
            <!-- <div class="col-2 border border-bottom-0 border-dark">
                <span class="fs-6">CDL</span>
                <div class="d-flex justify-content-evenly">
                    <FieldBoolean :fieldModel="props.sectionModel?.commercialDriverLicenseYes" :borderOptions="['border-0']" />
                    <FieldBoolean :fieldModel="props.sectionModel?.commercialDriverLicenseNo" :borderOptions="['border-0']" />
                </div>
            </div> -->
        </f-form-stack-panel>
        <f-form-stack-panel direction="horizontal">
            <!-- <FieldDropdown :fieldModel="props.sectionModel?.race" :borderOptions="['col-2', 'border-end-0', 'border-bottom-0']" />
            <FieldDropdown :fieldModel="props.sectionModel?.sex" :borderOptions="['col-1', 'border-end-0', 'border-bottom-0']" /> -->
            <f-field-control class="w-100" :label="dateOfBirth.label" name="dateOfBirthLabel" :label-for="dateOfBirth.id" :border-edges="['left', 'top', 'right']">
                <f-field-input :id="dateOfBirth.id" :name="dateOfBirth.name" v-model:value="dateOfBirth.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="height.label" name="heightLabel" :label-for="height.id" :border-edges="['left', 'top', 'right']">
                <f-field-input :id="height.id" :name="height.name" v-model:value="height.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="weight.label" name="weightLabel" :label-for="weight.id" :border-edges="['left', 'top', 'right']">
                <f-field-input :id="weight.id" :name="weight.name" v-model:value="weight.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="hairColor.label" name="hairColorLabel" :label-for="hairColor.id" :border-edges="['left', 'top', 'right']">
                <f-field-input :id="hairColor.id" :name="hairColor.name" v-model:value="hairColor.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="eyeColor.label" name="eyeColorLabel" :label-for="eyeColor.id" :border-edges="['left', 'top', 'right']">
                <f-field-input :id="eyeColor.id" :name="eyeColor.name" v-model:value="eyeColor.value" />
            </f-field-control>
        </f-form-stack-panel>
    </f-section>
</template>

<script setup lang="ts">
import {
    //FFieldCheckbox,
    FFieldControl,
    FFieldInput,
    FFormStackPanel,
    FSection } from "@forms/core";
import { ViolatorSectionModel } from "../../models/front-page/violator-section";

interface IViolatorSectionProps {
    section: ViolatorSectionModel;
}

const props = defineProps<IViolatorSectionProps>();
const firstName = props.section.getFirstName();
const middleName = props.section.getMiddleName();
const lastName = props.section.getLastName();
const streetAddress = props.section.getStreetAddress();
const city = props.section.getCity();
const state = props.section.getState();
const zipCode = props.section.getZipCode();
const driverLicenseState = props.section.getDriverLicenseState();
const driverLicenseNumber = props.section.getDriverLicenseNumber();
const driverLicenseClass = props.section.getDriverLicenseClass();
/* const commercialDriverLicenseYes = props.section.getCommercialDriverLicenseYes();
const commercialDriverLicenseNo = props.section.getCommercialDriverLicenseNo();
const race = props.section.getRace();
const sex = props.section.getSex(); */
const dateOfBirth = props.section.getDateOfBirth();
const height = props.section.getHeight();
const weight = props.section.getWeight();
const hairColor = props.section.getHairColor();
const eyeColor = props.section.getEyeColor();
</script>