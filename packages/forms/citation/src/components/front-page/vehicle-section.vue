<template>
    <FormSection>
        <div class="row row-cols-2 mb-3 g-0">
            <FieldDropdown :fieldModel="vehicleMakeField" />
            <FieldDropdown :fieldModel="vehicleModelField" />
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

const vehicleMakeField = props.sectionModel?.fields.find(field => field.name === 'vehicleMake') as FieldModel<FieldType.Dropdown> | undefined;
const vehicleModelField = props.sectionModel?.fields.find(field => field.name === 'vehicleModel') as FieldModel<FieldType.Dropdown> | undefined;
</script>