<template>
    <FormSection>
        <div class="container-fluid">
            <div class="border border-bottom-0 text-center">
                <h5>UNIFORM TRAFFIC TICKET</h5>
                <h6 class="mb-0">STATE OF SOUTH CAROLINA</h6>
                <h6 class="mb-0">VERSUS</h6>
            </div>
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
import { HeaderSectionModel } from "../../models/front-page/header-section";

interface IHeaderSectionProps {
    sectionModel: HeaderSectionModel | undefined;
}

const props = defineProps<IHeaderSectionProps>();

const agencyOriField = props.sectionModel?.fields.find(field => field.name === 'agencyOri') as FieldModel<FieldType.String> | undefined;
const agencyNameField = props.sectionModel?.fields.find(field => field.name === 'agencyName') as FieldModel<FieldType.String> | undefined;
const locationField = props.sectionModel?.fields.find(field => field.name === 'location') as FieldModel<FieldType.String> | undefined;

const townshipField = props.sectionModel?.fields.find(field => field.name === 'township') as FieldModel<FieldType.Boolean> | undefined;
const countyField = props.sectionModel?.fields.find(field => field.name === 'county') as FieldModel<FieldType.Boolean> | undefined;
const cityField = props.sectionModel?.fields.find(field => field.name === 'city') as FieldModel<FieldType.Boolean> | undefined;
</script>