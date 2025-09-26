<template>
    <FormSection>
        <div class="container-fluid">
            <h2>Agency Information</h2>
            <div class="row row-cols-2 mb-3">
                <FieldString :fieldModel="props.sectionModel?.agencyOri" />
                <FieldString :fieldModel="props.sectionModel?.agencyName" />
                <FieldString :fieldModel="props.sectionModel?.location" />
            </div>
            <div class="row row-cols-2 mb-3">
                <FieldBoolean :fieldModel="props.sectionModel?.township" />
                <FieldBoolean :fieldModel="props.sectionModel?.county" />
                <FieldBoolean :fieldModel="props.sectionModel?.city" />
            </div>
        </div>
    </FormSection>
</template> 

<script setup lang="ts">
//import { computed } from "vue";
import { FieldBoolean, FieldString, FormSection } from "@forms/core";
import { HeaderSectionModel } from "../../models/first-page/header-section";

interface IHeaderSectionProps {
    sectionModel: HeaderSectionModel | undefined;
}

const props = defineProps<IHeaderSectionProps>();
</script>