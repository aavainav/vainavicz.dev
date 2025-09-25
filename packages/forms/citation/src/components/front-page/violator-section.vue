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
        <div class="row row-cols-5 g-0">   
            <FieldString :fieldModel="driverLicenseStateField" :borderOptions="['border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="driverLicenseNumberField" />
            <FieldBoolean :fieldModel="driverLicenseNoneField" :borderOptions="['border-0']" />
            <FieldString :fieldModel="driverLicenseClassField" />
            <div>
                <span>CDL</span>
                <FieldBoolean :fieldModel="commercialDriverLicenseYesField" :borderOptions="['border-0']" />
                <FieldBoolean :fieldModel="commercialDriverLicenseNoField" :borderOptions="['border-0']" />
            </div>
        </div>
        <div class="row g-0">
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

const firstNameField = props.sectionModel?.fields.find(field => field.name === 'firstName') as FieldModel<FieldType.String> | undefined;
const middleNameField = props.sectionModel?.fields.find(field => field.name === 'middleName') as FieldModel<FieldType.String> | undefined;
const lastNameField = props.sectionModel?.fields.find(field => field.name === 'lastName') as FieldModel<FieldType.String> | undefined;

const streetAddressField = props.sectionModel?.fields.find(field => field.name === 'streetAddress') as FieldModel<FieldType.String> | undefined;
const cityField = props.sectionModel?.fields.find(field => field.name === 'city') as FieldModel<FieldType.String> | undefined;
const stateField = props.sectionModel?.fields.find(field => field.name === 'state') as FieldModel<FieldType.String> | undefined;
const zipCodeField = props.sectionModel?.fields.find(field => field.name === 'zipCode') as FieldModel<FieldType.String> | undefined;

const driverLicenseStateField = props.sectionModel?.fields.find(field => field.name === 'driverLicenseState') as FieldModel<FieldType.String> | undefined;
const driverLicenseNumberField = props.sectionModel?.fields.find(field => field.name === 'driverLicenseNumber') as FieldModel<FieldType.String> | undefined;
const driverLicenseNoneField = props.sectionModel?.fields.find(field => field.name === 'driverLicenseNone') as FieldModel<FieldType.Boolean> | undefined;
const driverLicenseClassField = props.sectionModel?.fields.find(field => field.name === 'driverLicenseClass') as FieldModel<FieldType.String> | undefined;
const commercialDriverLicenseYesField = props.sectionModel?.fields.find(field => field.name === 'commercialDriverLicenseYes') as FieldModel<FieldType.Boolean> | undefined;
const commercialDriverLicenseNoField = props.sectionModel?.fields.find(field => field.name === 'commercialDriverLicenseNo') as FieldModel<FieldType.Boolean> | undefined;

const raceField = props.sectionModel?.fields.find(field => field.name === 'race') as FieldModel<FieldType.Dropdown> | undefined;
const sexField = props.sectionModel?.fields.find(field => field.name === 'sex') as FieldModel<FieldType.Dropdown> | undefined;
const dateOfBirthField = props.sectionModel?.fields.find(field => field.name === 'dateOfBirth') as FieldModel<FieldType.String> | undefined;
const heightField = props.sectionModel?.fields.find(field => field.name === 'height') as FieldModel<FieldType.String> | undefined;
const weightField = props.sectionModel?.fields.find(field => field.name === 'weight') as FieldModel<FieldType.String> | undefined;
const hairColorField = props.sectionModel?.fields.find(field => field.name === 'hairColor') as FieldModel<FieldType.String> | undefined;
const eyeColorField = props.sectionModel?.fields.find(field => field.name === 'eyeColor') as FieldModel<FieldType.String> | undefined;
</script>