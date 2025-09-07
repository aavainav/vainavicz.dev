<template>
    <form-section>
        <div class="container-fluid">
            <h2>Agency Information</h2>
            <div class="row row-cols-2 mb-3">
                <field-string :fieldModel="agencyOriField" />
                <field-dropdown :fieldModel="agencyNameField" />
            </div>
            <field-boolean :fieldModel="agencyConfirmedField" />
            <field-number :fieldModel="numberOfUnitsField" />
        </div>
    </form-section>
</template> 

<script setup lang="ts">
import { FieldDropdownModel, FieldModel, FieldType, FormSection } from "@forms/core";
import { FieldBoolean, FieldDropdown, FieldNumber, FieldString } from "@forms/core";
import { HeaderSectionModel } from "../../models/first-page/header-section";

interface IHeaderSectionProps {
    sectionModel: HeaderSectionModel
}

const props = defineProps<IHeaderSectionProps>();

// Better way to pass the field model to the child than this?
const agencyOriField = props.sectionModel.fields['agencyOri'] as FieldModel<FieldType.String>;
const agencyNameField = props.sectionModel.fields['agencyName'] as FieldDropdownModel;
const agencyConfirmedField = props.sectionModel.fields['agencyConfirmed'] as FieldModel<FieldType.Boolean>;
const numberOfUnitsField = props.sectionModel.fields['numberOfUnits'] as FieldModel<FieldType.Number>;
</script>