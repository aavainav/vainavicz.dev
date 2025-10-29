<template>
    <f-section title="Vehicle Section">
        <f-form-stack-panel direction="horizontal"> 
            <f-field-control class="w-100" label="Vehicle Make" name="vehicleMakeLabel" label-for="vehicleMake" :border-edges="['left', 'top', 'right']">
                <f-field-input :id="vehicleMake.id" :name="vehicleMake.name" v-model:value="vehicleMake.value" />
            </f-field-control>
            <f-field-control class="w-100" label="Vehicle Model" name="vehicleModelLabel" label-for="vehicleModel" :border-edges="['top', 'right']">
                <f-field-input :id="vehicleModel.id" :name="vehicleModel.name" v-model:value="vehicleModel.value" />
            </f-field-control>
        </f-form-stack-panel>
        <f-form-stack-panel direction="horizontal">
            <f-field-control class="w-100" label="Vehicle Year" name="vehicleYearLabel" label-for="vehicleYear" :border-edges="['top', 'right']">
                <f-field-input :id="vehicleYear.id" :name="vehicleYear.name" v-model:value="vehicleYear.value" />
            </f-field-control>
            <f-field-control class="w-100" label="Vehicle VIN" name="vehicleVinLabel" label-for="vehicleVin" :border-edges="['top', 'right']">
                <f-field-input :id="vehicleVin.id" :name="vehicleVin.name" v-model:value="vehicleVin.value" />
            </f-field-control>
        </f-form-stack-panel> 
    </f-section>
</template>

<script setup lang="ts">
import { FFieldControl, FFieldInput, FSection, FFormStackPanel } from "@forms/core";
import { VehicleSectionModel } from "../../models/first-page/vehicle-section";

interface IVehicleSectionProps {
    vehicleSection: VehicleSectionModel;
}

const props = defineProps<IVehicleSectionProps>();
const vehicleMake = props.vehicleSection.getVehicleMake();
const vehicleModel = props.vehicleSection.getVehicleModel();
const vehicleYear = props.vehicleSection.getVehicleYear();
const vehicleVin = props.vehicleSection.getVehicleVin();
</script>