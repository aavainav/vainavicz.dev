<template>
    <FormSection>
        <div class="container-fluid">
            <h2>Vehicle</h2>
            <div class="row row-cols-2 mb-3">
                <FieldDropdown :fieldModel="props.sectionModel?.vehicleMake" />
                <FieldDropdown :fieldModel="props.sectionModel?.vehicleModel" />
            </div>
        </div>
    </FormSection>
</template> 

<script setup lang="ts">
import { FieldDropdown, FormSection } from "@forms/core";
import { VehicleSectionModel } from "../../models/first-page/vehicle-section";

interface IVehicleSectionProps {
    sectionModel: VehicleSectionModel | undefined;
}

const props = defineProps<IVehicleSectionProps>();
</script>