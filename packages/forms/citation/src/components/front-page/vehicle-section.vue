<template>
    <FormSection>
        <div class="row g-0">
            <FieldString :fieldModel="props.sectionModel?.vehicleLicenseNumber" :borderOptions="['col-2', 'border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.vehicleState" :borderOptions="['col-2', 'border-end-0', 'border-bottom-0']" />
            <FieldDropdown :fieldModel="props.sectionModel?.vehicleMake" :borderOptions="['col-2', 'border-end-0', 'border-bottom-0']" />
            <FieldString :fieldModel="props.sectionModel?.vehicleYear" :borderOptions="['col-2', 'border-end-0', 'border-bottom-0']" />
            <div class="container-fluid">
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
            </div>
        </div>
    </FormSection>
</template> 

<script setup lang="ts">
import { FieldBoolean, FieldDropdown, FieldString, FormSection } from "@forms/core";
import { VehicleSectionModel } from "../../models/front-page/vehicle-section";

interface IVehicleSectionProps {
    sectionModel: VehicleSectionModel | undefined;
}

const props = defineProps<IVehicleSectionProps>();
</script>