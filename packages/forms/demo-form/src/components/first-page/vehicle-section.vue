<template>
    <form-section>
        <div class="container-fluid">
            <h2>Vehicle</h2>
            <div class="row row-cols-2 mb-3">
                <field-dropdown :fieldModel="props.sectionModel?.fields.get('vehicleMake')" />
                <field-dropdown :fieldModel="props.sectionModel?.fields.get('vehicleModel')" />
            </div>
        </div>
    </form-section>
</template> 

<script setup lang="ts">
import { FormSection } from "@forms/core";
import { FieldDropdown } from "@forms/core";
import { VehicleSectionModel } from "../../models/first-page/vehicle-section";

interface IVehicleSectionProps {
    sectionModel: VehicleSectionModel | undefined;
}

const props = defineProps<IVehicleSectionProps>();
</script>