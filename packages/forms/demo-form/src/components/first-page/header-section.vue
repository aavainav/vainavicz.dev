<template>
    <FormSection>
        <div class="container-fluid">
            <h2>Agency Information</h2>
            <div class="row row-cols-2 mb-3">
                <FieldString :fieldModel="agencyOriField" />
                <FieldString :fieldModel="agencyNameField" />
                <FieldString :fieldModel="locationField" />
            </div>
            <div class="row row-cols-2 mb-3">
                <FieldBoolean :fieldModel="townshipField" />
                <FieldBoolean :fieldModel="countyField" />
                <FieldBoolean :fieldModel="cityField" />
            </div>
        </div>
    </FormSection>
</template> 

<script setup lang="ts">
//import { computed } from "vue";
import { FieldBoolean, FieldModel, FieldString, FieldType, FormSection } from "@forms/core";
import { HeaderSectionModel } from "../../models/first-page/header-section";

interface IHeaderSectionProps {
    sectionModel: HeaderSectionModel | undefined;
}

const props = defineProps<IHeaderSectionProps>();

const agencyOriField = props.sectionModel?.fields.get('agencyOri') as FieldModel<FieldType.String> | undefined;
const agencyNameField = props.sectionModel?.fields.get('agencyName') as FieldModel<FieldType.String> | undefined;
const locationField = props.sectionModel?.fields.get('location') as FieldModel<FieldType.String> | undefined;

const townshipField = props.sectionModel?.fields.get('township') as FieldModel<FieldType.Boolean> | undefined;
const countyField = props.sectionModel?.fields.get('county') as FieldModel<FieldType.Boolean> | undefined;
const cityField = props.sectionModel?.fields.get('city') as FieldModel<FieldType.Boolean> | undefined;
</script>