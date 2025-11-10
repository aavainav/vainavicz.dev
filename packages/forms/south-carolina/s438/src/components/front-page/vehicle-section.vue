<template>
    <f-section>
        <f-form-stack-panel direction="horizontal">
            <f-field-control class="w-100" :label="vehicleLicenseNumber.label" name="vehicleLicenseNumberLabel" :label-for="vehicleLicenseNumber.id" :border-edges="['left', 'top']">
                <f-field-input :id="vehicleLicenseNumber.id" :name="vehicleLicenseNumber.name" v-model:value="vehicleLicenseNumber.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="vehicleState.label" name="vehicleStateLabel" :label-for="vehicleState.id" :border-edges="['left', 'top']">
                <f-field-input :id="vehicleState.id" :name="vehicleState.name" v-model:value="vehicleState.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="vehicleMake.label" name="vehicleMakeLabel" :label-for="vehicleMake.id" :border-edges="['left', 'top']">
                <f-field-input :id="vehicleMake.id" :name="vehicleMake.name" v-model:value="vehicleMake.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="vehicleYear.label" name="vehicleYearLabel" :label-for="vehicleYear.id" :border-edges="['left', 'top', 'right']">
                <f-field-input :id="vehicleYear.id" :name="vehicleYear.name" v-model:value="vehicleYear.value" />
            </f-field-control>
        </f-form-stack-panel>
            <!-- <div class="container-fluid">
                <div class="row row-cols-5 g-0">
                    <FieldBoolean :fieldModel="props.sectionModel?.sixteenPassengerVehicle" />
                    <FieldBoolean :fieldModel="props.sectionModel?.auto" />
                    <FieldBoolean :fieldModel="props.sectionModel?.bicycle" />
                    <FieldBoolean :fieldModel="props.sectionModel?.combination" />
                    <FieldBoolean :fieldModel="props.sectionModel?.commercialVehicle" />
                </div>
                <div class="row row-cols-5 g-0">
                    <FieldBoolean :fieldModel="props.sectionModel?.hazardousMaterials" />
                    <FieldBoolean :fieldModel="props.sectionModel?.moped" />
                    <FieldBoolean :fieldModel="props.sectionModel?.motorcycle" />
                    <FieldBoolean :fieldModel="props.sectionModel?.pedestrian" />
                    <FieldBoolean :fieldModel="props.sectionModel?.other" />
                </div>
            </div> -->
    </f-section>
</template> 

<script setup lang="ts">
import {
    FFieldControl,
    FFieldInput,
    FFormStackPanel,
    FSection } from "@forms/core";
import { VehicleSectionModel } from "../../models/front-page/vehicle-section";

interface IVehicleSectionProps {
    section: VehicleSectionModel;
}

const props = defineProps<IVehicleSectionProps>();
const vehicleLicenseNumber = props.section.getLicenseNumber();
const vehicleState = props.section.getLicenseState();
const vehicleMake = props.section.getMake();
const vehicleYear = props.section.getYear();
</script>