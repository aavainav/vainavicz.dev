<template>
    <FormSection>
        <div class="container-fluid">
            <h2>Agency Information</h2>
            <div class="row row-cols-2 mb-3">
                <FieldString :fieldModel="props.sectionModel?.agencyOri" />
                <FieldString :fieldModel="props.sectionModel?.agencyName" />
            </div>
        </div>
    </FormSection>
</template> 

<script setup lang="ts">
import { FieldString, FormSection } from "@forms/core";
import { HeaderSectionModel } from "../../models/second-page/header-section";

interface IHeaderSectionProps {
    sectionModel: HeaderSectionModel | undefined;
}

const props = defineProps<IHeaderSectionProps>();
</script>