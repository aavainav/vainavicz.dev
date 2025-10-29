<template>
    <f-section title="Violation Information">
        <f-form-stack-panel direction="horizontal"> 
            <f-field-control class="w-100" :label="violationCode.label" name="violationCodeLabel" :label-for="violationCode.id">
                <f-field-input :id="violationCode.id" :name="violationCode.name" v-model:value="violationCode.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="violationDescription.label" name="violationDescriptionLabel" :label-for="violationDescription.id" :border-edges="['top', 'right', 'bottom']">
                <f-field-input :id="violationDescription.id" :name="violationDescription.name" v-model:value="violationDescription.value" />
            </f-field-control>
        </f-form-stack-panel>
    </f-section>
</template>

<script setup lang="ts">
import { FFieldControl, FFieldInput, FSection, FFormStackPanel } from "@forms/core";
import { ViolationSectionModel } from "../../models/second-page/violation-section";

interface IViolationSectionProps {
    violationSection: ViolationSectionModel;
}

const props = defineProps<IViolationSectionProps>();
const violationCode = props.violationSection.getViolationCode();
const violationDescription = props.violationSection.getViolationDescription();
</script>