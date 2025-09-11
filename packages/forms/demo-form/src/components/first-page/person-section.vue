<template>
    <form-section>
        <div class="container-fluid">
            <h2>Personal Information</h2>
            <div class="row row-cols-2 mb-3">
                <field-string :fieldModel="props.sectionModel.fields.get('firstNameField')" />
                <field-string :fieldModel="props.sectionModel.fields.get('lastNameField')" />
                <field-number :fieldModel="props.sectionModel.fields.get('ageField')" />
                <field-string :fieldModel="props.sectionModel.fields.get('dateOfBirthField')" />
                <field-number :fieldModel="props.sectionModel.fields.get('heightField')" />
                <field-number :fieldModel="props.sectionModel.fields.get('weightField')" />
            </div>
        </div>
    </form-section>
</template>

<script setup lang="ts">
import { FormSection } from "@forms/core";
import { FieldNumber, FieldString  } from "@forms/core";
import { PersonSectionModel } from "../../models/first-page/person-section";

interface IPersonSectionProps {
    sectionModel: PersonSectionModel
}

const props = defineProps<IPersonSectionProps>();
</script>