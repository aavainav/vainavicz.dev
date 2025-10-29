<template>
    <f-section title="Agency Information">
        <f-form-stack-panel direction="horizontal"> 
            <f-field-control class="w-100" :label="agencyName.label" name="agencyNameLabel" :label-for="agencyName.id" :border-edges="['left', 'top', 'right']">
                <f-field-input :id="agencyName.id" :name="agencyName.name" v-model:value="agencyName.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="agencyCode.label" name="agencyCodeLabel" :label-for="agencyCode.id" :border-edges="['top', 'right']">
                <f-field-input :id="agencyCode.id" :name="agencyCode.name" v-model:value="agencyCode.value" />
            </f-field-control>
        </f-form-stack-panel>
        <f-form-stack-panel direction="horizontal">
            <f-field-control class="w-100" :label="agencyOri.label" name="agencyOriLabel" :label-for="agencyOri.id" :border-edges="['left', 'top', 'right']">
                <f-field-input :id="agencyOri.id" :name="agencyOri.name" v-model:value="agencyOri.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="agencyAddress.label" name="agencyAddressLabel" :label-for="agencyAddress.id" :border-edges="['top', 'right']">
                <f-field-input :id="agencyAddress.id" :name="agencyAddress.name" v-model:value="agencyAddress.value" />
            </f-field-control>
        </f-form-stack-panel> 
    </f-section>
</template>

<script setup lang="ts">
import { FFieldControl, FFieldInput, FSection, FFormStackPanel } from "@forms/core";
import { AgencySectionModel } from "../../models/second-page/agency-section";

interface IAgencySectionProps {
    agencySection: AgencySectionModel;
}

const props = defineProps<IAgencySectionProps>();
const agencyName = props.agencySection.getAgencyName();
const agencyCode = props.agencySection.getAgencyCode();
const agencyOri = props.agencySection.getAgencyOri();
const agencyAddress = props.agencySection.getAgencyAddress();
</script>