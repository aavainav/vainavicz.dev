<template>
    <FormSection>
        <div class="row row-cols-2 mb-3 g-0">
            <FieldString :fieldModel="props.sectionModel?.vehicleField" :borderOptions="['border-end-0', 'border-bottom-0']" />
            <FieldDropdown :fieldModel="vehicleMakeField" />
        </div>
    </FormSection>
</template> 

<script setup lang="ts">
import { FieldDropdown, FieldModel, FieldType, FormSection } from "@forms/core";
import { VehicleSectionModel } from "../../models/front-page/vehicle-section";

interface IVehicleSectionProps {
    sectionModel: VehicleSectionModel | undefined;
}

const props = defineProps<IVehicleSectionProps>();

const vehicleLicenseNumberField = props.sectionModel?.fields.find(field => field.name === 'vehicleLicenseNumber') as FieldModel<FieldType.String> | undefined;
const vehicleStateField = props.sectionModel?.fields.find(field => field.name === 'vehicleState ') as FieldModel<FieldType.String> | undefined;
const vehicleMakeField = props.sectionModel?.fields.find(field => field.name === 'vehicleMake') as FieldModel<FieldType.Dropdown> | undefined;
</script>