<template>
    <FormSection>
        <div class="container-fluid">
            <h2>Personal Information</h2>
            <div class="row row-cols-2 mb-3">
                <FieldString :fieldModel="firstNameField" />
                <FieldString :fieldModel="middleNameField" />
                <FieldString :fieldModel="lastNameField" />
            </div>
            <div class="row row-cols-4 mb-3">
                <FieldString :fieldModel="streetAddressField" />
                <FieldString :fieldModel="cityField" />
                <FieldString :fieldModel="stateField" />
                <FieldString :fieldModel="zipCodeField" />
            </div>
            <div class="row row-cols-4 mb-3">
                <FieldString :fieldModel="driverLicenseStateField" />
                <FieldString :fieldModel="driverLicenseNumberField" />
                <FieldBoolean :fieldModel="driverLicenseNoneField" />
                <FieldString :fieldModel="driverLicenseClassField" />

                <FieldBoolean :fieldModel="commercialDriverLicenseYesField" />
                <FieldBoolean :fieldModel="commercialDriverLicenseNoField" />
            </div>
            <div class="row row-cols-3 mb-3">
                <FieldDropdown :fieldModel="sexField" />
                <FieldString :fieldModel="heightField" />
                <FieldString :fieldModel="weightField" />
                <FieldString :fieldModel="hairColorField" />
                <FieldString :fieldModel="eyeColorField" />

            </div>
            <div class="row row-cols-2 mb-3">
                <FieldString :fieldModel="dateOfBirthField" />
                <FieldDropdown :fieldModel="raceField" />
            </div>
        </div>
    </FormSection>
</template>

<script setup lang="ts">
// @name ViolatorSection
import { 
    FieldDropdown,
    FieldModel, 
    FieldString, 
    FieldType, 
    FormSection } from "@forms/core";
import { ViolatorSectionModel } from "../../models/front-page/violator-section";
import FieldBoolean from "forms/core/src/components/field-boolean.vue";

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

const driverLicenseStateField = props.sectionModel?.fields.find(field => field.name === 'firstName') as FieldModel<FieldType.String> | undefined;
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