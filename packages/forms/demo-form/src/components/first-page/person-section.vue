<template>
    <FormSection>
        <div class="container-fluid">
            <h2>Personal Information</h2>
            <div class="row row-cols-2 mb-3">
                <FieldString :fieldModel="firstNameField" />
                <FieldString :fieldModel="lastNameField" />
                <FieldString :fieldModel="dateOfBirthField" />
                <FieldDropdown :fieldModel="raceField" />
            </div>
        </div>
    </FormSection>
</template>

<script setup lang="ts">
import { 
    FieldDropdown, 
    FieldDropdownModel, 
    FieldModel, 
    FieldString, 
    FieldType, 
    FormSection } from "@forms/core";
import { PersonSectionModel } from "../../models/first-page/person-section";

interface IPersonSectionProps {
    sectionModel: PersonSectionModel | undefined;
}

const props = defineProps<IPersonSectionProps>(); 

const firstNameField = props.sectionModel?.fields.get('firstName') as FieldModel<FieldType.String> | undefined;
const lastNameField = props.sectionModel?.fields.get('lastName') as FieldModel<FieldType.String> | undefined;
const dateOfBirthField = props.sectionModel?.fields.get('dateOfBirth') as FieldModel<FieldType.String> | undefined;
const raceField = props.sectionModel?.fields.get('race') as FieldDropdownModel | undefined;
</script>