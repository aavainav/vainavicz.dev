<template>
    <form-section>
        <div class="container-fluid">
            <h2>Agency Information</h2>
            <div class="row row-cols-2 mb-3">
                <field-string :fieldModel="props.sectionModel?.fields.get('agencyOriField')" />
                <field-string :fieldModel="props.sectionModel?.fields.get('agencyNameField')" />
                <field-string :fieldModel="props.sectionModel?.fields.get('locationField')" />
            </div>
            <div class="row row-cols-2 mb-3">
                <field-boolean :fieldModel="props.sectionModel?.fields.get('townshipField')" />
                <field-boolean :fieldModel="props.sectionModel?.fields.get('countyField')" />
                <field-boolean :fieldModel="props.sectionModel?.fields.get('cityField')" />
            </div>
        </div>
    </form-section>
</template> 

<script setup lang="ts">
import { FieldBoolean, FieldString, FormSection } from "@forms/core";
import { HeaderSectionModel } from "../../models/first-page/header-section";

interface IHeaderSectionProps {
    sectionModel: HeaderSectionModel | undefined;
}

const props = defineProps<IHeaderSectionProps>();
</script>