<template>
    <FormSection>
        <div class="container-fluid">
            <h2>Personal Information</h2>
            <div class="row row-cols-2 mb-3">
                <FieldString :fieldModel="props.sectionModel?.firstName" />
                <FieldString :fieldModel="props.sectionModel?.lastName" />
                <FieldString :fieldModel="props.sectionModel?.dateOfBirth" />
                <FieldDropdown :fieldModel="props.sectionModel?.race" />
            </div>
        </div>
    </FormSection>
</template>

<script setup lang="ts">
import { 
    FieldDropdown,
    FieldString, 
    FormSection } from "@forms/core";
import { PersonSectionModel } from "../../models/first-page/person-section";

interface IPersonSectionProps {
    sectionModel: PersonSectionModel | undefined;
}

const props = defineProps<IPersonSectionProps>(); 
</script>