<template>
    <f-section>
        <f-form-stack-panel direction="horizontal">
            <f-field-control class="w-100" :label="name.label" name="nameLabel" :label-for="name.id" :border-edges="['left', 'top']">
                <f-field-input :id="name.id" :name="name.name" v-model:value="name.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="rank.label" name="rankLabel" :label-for="rank.id" :border-edges="['left', 'top']">
                <f-field-input :id="rank.id" :name="rank.name" v-model:value="rank.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="sccjaOfficerNumber.label" name="sccjaOfficerNumberLabel" :label-for="sccjaOfficerNumber.id" :border-edges="['left', 'top']">
                <f-field-input :id="sccjaOfficerNumber.id" :name="sccjaOfficerNumber.name" v-model:value="sccjaOfficerNumber.value" />
            </f-field-control>
        </f-form-stack-panel>
        <f-form-stack-panel direction="horizontal">
            <f-field-control class="w-100" :label="bailDeposited.label" name="bailDepositedLabel" :label-for="bailDeposited.id" :border-edges="['left', 'top']">
                <f-field-input :id="bailDeposited.id" :name="bailDeposited.name" v-model:value="bailDeposited.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="dateOfArrest.label" name="dateOfArrestLabel" :label-for="dateOfArrest.id" :border-edges="['left', 'top']">
                <f-field-input :id="dateOfArrest.id" :name="dateOfArrest.name" v-model:value="dateOfArrest.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="bondAmountRequested.label" name="bondAmountRequestedLabel" :label-for="bondAmountRequested.id" :border-edges="['left', 'top']">
                <f-field-input :id="bondAmountRequested.id" :name="bondAmountRequested.name" v-model:value="bondAmountRequested.value" />
            </f-field-control>
        </f-form-stack-panel>
    </f-section>
</template> 

<script setup lang="ts">
import {
    FFieldControl,
    FFieldInput,
    FFormStackPanel,
    FSection } from "@forms/core";
import { ArrestingOfficerSectionModel } from "../../models/front-page/arresting-officer-section";

interface IArrestingOfficerSectionProps {
    section: ArrestingOfficerSectionModel;
}

const props = defineProps<IArrestingOfficerSectionProps>();
const name = props.section.getOfficerName();
const rank = props.section.getOfficerRank();
const sccjaOfficerNumber = props.section.getSccjaOfficerNumber();
const bailDeposited = props.section.getBailDeposited();
const dateOfArrest = props.section.getDateOfArrest();
const bondAmountRequested = props.section.getBondAmountRequested();
</script>