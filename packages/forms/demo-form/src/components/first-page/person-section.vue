<template>
    <form-section>
        <div class="container-fluid">
            <h2>Personal Information</h2>
            <div class="row row-cols-2 mb-3">
                <field-string :fieldModel="firstNameField" />
                <field-string :fieldModel="lastNameField" />
                <field-number :fieldModel="ageField" />
                <field-string :fieldModel="dateOfBirthField" />
                <field-number :fieldModel="heightField" />
                <field-number :fieldModel="weightField" />
            </div>
        </div>
    </form-section>
</template>

<script setup lang="ts">
import { FieldModel, FieldType, FormSection } from "@forms/core";
import { FieldNumber, FieldString  } from "@forms/core";
import { PersonSectionModel } from "../../models/first-page/person-section";

interface IPersonSectionProps {
    sectionModel: PersonSectionModel
}

const props = defineProps<IPersonSectionProps>();

// Better way to pass the field model to the child than this?
const firstNameField = props.sectionModel.fields['firstName'] as FieldModel<FieldType.String>;
const lastNameField = props.sectionModel.fields['lastName'] as FieldModel<FieldType.String>;
const ageField = props.sectionModel.fields['age'] as FieldModel<FieldType.Number>;
const dateOfBirthField = props.sectionModel.fields['dateOfBirth'] as FieldModel<FieldType.String>;
const heightField = props.sectionModel.fields['height'] as FieldModel<FieldType.Number>;
const weightField = props.sectionModel.fields['weight'] as FieldModel<FieldType.Number>;
</script>