<template>
    <f-section title="Agency Information">
        <f-form-stack-panel direction="horizontal"> 
            <f-field-control class="w-100" label="Agency Name" name="agencyNameLabel" label-for="agencyName" :border-edges="['left', 'top', 'right']">
                <f-field-input id="agencyName" name="agencyName" v-model:value="props.model.getAgencyName().value" />
            </f-field-control>
            <f-field-control class="w-100" label="Agency Code" name="agencyCodeLabel" label-for="agencyCode" :border-edges="['top', 'right']">
                <f-field-input id="agencyCode" name="agencyCode" v-model:value="props.model.getAgencyCode().value" />
            </f-field-control>
        </f-form-stack-panel>
        <f-form-stack-panel direction="horizontal">
            <f-field-control class="w-100" label="Agency Ori" name="agencyOriLabel" label-for="agencyOri" :border-edges="['top', 'right']">
                <f-field-input id="agencyOri" name="agencyOri" v-model:value="props.model.getAgencyOri().value" />
            </f-field-control>
            <f-field-control class="w-100" label="Address" name="agencyAddressLabel" label-for="agencyAddress" :border-edges="['top', 'right']">
                <f-field-input id="agencyAddress" name="agencyAddress" v-model:value="props.model.getAgencyAddress().value" />
            </f-field-control>
        </f-form-stack-panel> 
    </f-section>
</template>

<script setup lang="ts">
import { FFieldControl, FFieldInput, FSection, FFormStackPanel } from "@forms/core";
import { AgencySectionModel } from "../../models/first-page/agency-section";

interface IAgencySectionProps {
    model: AgencySectionModel;
}

const props = defineProps<IAgencySectionProps>();
</script>