<template>
    <form-section>
        <div class="container-fluid">
            <h2>Vehicle</h2>
            <div class="row row-cols-2 mb-3">
                <field-dropdown :fieldModel="vehicleMakeField" />
                <field-dropdown :fieldModel="vehicleModelField" />
            </div>
        </div>
    </form-section>
</template> 

<script setup lang="ts">
import { FieldDropdownModel, FormSection } from "@forms/core";
import { FieldDropdown } from "@forms/core";
import { VehicleSectionModel } from "../../models/first-page/vehicle-section";

interface IVehicleSectionProps {
    sectionModel: VehicleSectionModel
}

const props = defineProps<IVehicleSectionProps>();

// Better way to pass the field model to the child than this?
const vehicleMakeField = props.sectionModel.fields['vehicleMake'] as FieldDropdownModel;
const vehicleModelField = props.sectionModel.fields['vehicleModel'] as FieldDropdownModel;
</script>