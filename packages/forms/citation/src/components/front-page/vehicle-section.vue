<template>
    <FormSection>
        <div class="row row-cols-2 mb-3 g-0">
            <FieldString :fieldModel="props.sectionModel?.vehicleLicenseNumber" :borderOptions="['border-end-0', 'border-bottom-0']" />
            <FieldDropdown :fieldModel="props.sectionModel?.vehicleMake" />
        </div>
    </FormSection>
</template> 

<script setup lang="ts">
import { FieldDropdown, FieldString, FormSection } from "@forms/core";
import { VehicleSectionModel } from "../../models/front-page/vehicle-section";

interface IVehicleSectionProps {
    sectionModel: VehicleSectionModel | undefined;
}

const props = defineProps<IVehicleSectionProps>();
</script>