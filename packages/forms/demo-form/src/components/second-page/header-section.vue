<template>
    <FormSection>
        <div class="container-fluid">
            <h2>Agency Information</h2>
            <div class="row row-cols-2 mb-3">
                <FieldString :fieldModel="agencyOriField" />
                <FieldString :fieldModel="agencyNameField" />
            </div>
        </div>
    </FormSection>
</template> 

<script setup lang="ts">
import { FieldModel, FieldString, FieldType, FormSection } from "@forms/core";
import { HeaderSectionModel } from "../../models/first-page/header-section";

interface IHeaderSectionProps {
    sectionModel: HeaderSectionModel | undefined;
}

const props = defineProps<IHeaderSectionProps>();

const agencyOriField = props.sectionModel?.fields.get('agencyOri') as FieldModel<FieldType.String> | undefined;
const agencyNameField = props.sectionModel?.fields.get('agencyName') as FieldModel<FieldType.String> | undefined;
</script>