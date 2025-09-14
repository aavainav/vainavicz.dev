<template>
    <form-section>
        <div class="container-fluid">
            <h2>Personal Information</h2>
            <div class="row row-cols-2 mb-3">
                <field-string :fieldModel="props.sectionModel?.fields.get('firstNameField')" />
                <field-string :fieldModel="props.sectionModel?.fields.get('lastNameField')" />
                <field-string :fieldModel="props.sectionModel?.fields.get('dateOfBirthField')" />
                <field-dropdown :fieldModel="props.sectionModel?.fields.get('raceField')" />
            </div>
        </div>
    </form-section>
</template>

<script setup lang="ts">
import { FormSection } from "@forms/core";
import { FieldDropdown, FieldString  } from "@forms/core";
import { PersonSectionModel } from "../../models/first-page/person-section";

interface IPersonSectionProps {
    sectionModel: PersonSectionModel | undefined;
}

const props = defineProps<IPersonSectionProps>();
</script>