<template>
    <FormSection>
        <div class="container-fluid">
            <h2>Vehicle</h2>
            <div class="row row-cols-2 mb-3">
                <FieldDropdown :fieldModel="vehicleMakeField" />
                <FieldDropdown :fieldModel="vehicleModelField" />
            </div>
        </div>
    </FormSection>
</template> 

<script setup lang="ts">
import { FieldDropdown, FieldDropdownModel, FormSection } from "@forms/core";
import { VehicleSectionModel } from "../../models/first-page/vehicle-section";

interface IVehicleSectionProps {
    sectionModel: VehicleSectionModel | undefined;
}

const props = defineProps<IVehicleSectionProps>();

const vehicleMakeField = props.sectionModel?.fields.get('vehicleMake') as FieldDropdownModel | undefined;
const vehicleModelField = props.sectionModel?.fields.get('vehicleModel') as FieldDropdownModel | undefined;
</script>