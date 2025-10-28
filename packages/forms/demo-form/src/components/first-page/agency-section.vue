<template>
    <f-section title="Agency Information">
        <p>This section contains agency information.</p>
        <f-field-control label="Agency Name" name="agencyNameLabel" label-for="agencyName" required>
            <f-field-input id="agencyName" name="agencyName" placeholder="Enter agency name" v-model:value="props.model.getAgencyName().value" />
        </f-field-control>
        <f-field-control label="Agency Code" name="agencyCodeLabel" label-for="agencyCode" required>
            <f-field-input id="agencyCode" name="agencyCode" placeholder="Enter agency code" v-model:value="props.model.getAgencyCode().value" />
        </f-field-control>
    </f-section>
</template>

<script setup lang="ts">
import { FFieldControl, FFieldInput, FSection } from "@forms/core";
import { AgencySectionModel } from "../../models/first-page/agency-section";

interface IAgencySectionProps {
    model: AgencySectionModel;
}

const props = defineProps<IAgencySectionProps>();
</script>