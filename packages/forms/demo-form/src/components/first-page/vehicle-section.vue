<template>
    <f-section title="Vehicle Section">
        <f-form-stack-panel direction="horizontal"> 
            <f-field-control class="w-100" label="Vehicle Make" name="vehicleMakeLabel" label-for="vehicleMake" :border-edges="['left', 'top', 'right']">
                <f-field-input id="vehicleMake" name="vehicleMake" v-model:value="props.model.getVehicleMake().value" />
            </f-field-control>
            <f-field-control class="w-100" label="Vehicle Model" name="vehicleModelLabel" label-for="vehicleModel" :border-edges="['top', 'right']">
                <f-field-input id="vehicleModel" name="vehicleModel" v-model:value="props.model.getVehicleModel().value" />
            </f-field-control>
        </f-form-stack-panel>
        <f-form-stack-panel direction="horizontal">
            <f-field-control class="w-100" label="Vehicle Year" name="vehicleYearLabel" label-for="vehicleYear" :border-edges="['top', 'right']">
                <f-field-input id="vehicleYear" name="vehicleYear" v-model:value="props.model.getVehicleYear().value" />
            </f-field-control>
            <f-field-control class="w-100" label="Vehicle VIN" name="vehicleVinLabel" label-for="vehicleVin" :border-edges="['top', 'right']">
                <f-field-input id="vehicleVin" name="vehicleVin" v-model:value="props.model.getVehicleVin().value" />
            </f-field-control>
        </f-form-stack-panel> 
    </f-section>
</template>

<script setup lang="ts">
import { FFieldControl, FFieldInput, FSection, FFormStackPanel } from "@forms/core";
import { VehicleSectionModel } from "../../models/first-page/vehicle-section";

interface IVehicleSectionProps {
    model: VehicleSectionModel;
}

const props = defineProps<IVehicleSectionProps>();
</script>