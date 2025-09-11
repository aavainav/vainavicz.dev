<template>
    <form-section>
        <div class="container-fluid">
            <h2>Agency Information</h2>
            <div class="row row-cols-2 mb-3">
                <field-string :fieldModel="props.sectionModel.fields.get('agencyOriField')" />
                <field-dropdown :fieldModel="props.sectionModel.fields.get('agencyNameField')" />
            </div>
            <field-boolean :fieldModel="props.sectionModel.fields.get('agencyConfirmedField')" />
            <field-number :fieldModel="props.sectionModel.fields.get('numberOfUnitsField')" />
        </div>
    </form-section>
</template> 

<script setup lang="ts">
import { FormSection } from "@forms/core";
import { FieldBoolean, FieldDropdown, FieldNumber, FieldString } from "@forms/core";
import { HeaderSectionModel } from "../../models/first-page/header-section";

interface IHeaderSectionProps {
    sectionModel: HeaderSectionModel
}

const props = defineProps<IHeaderSectionProps>();
</script>