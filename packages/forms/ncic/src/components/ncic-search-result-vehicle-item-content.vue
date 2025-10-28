<template>
    <div class="ncic-search-result-vehicle-item-content">
        <p>Vehicle ID: {{ props.vehicleData.id }}</p>
        <p>Make: {{ props.vehicleData.make }}</p>
        <p>Model: {{ props.vehicleData.model }}</p>
        <p>Year: {{ props.vehicleData.year }}</p>
    </div>
</template>

<script setup lang="ts">
import { IVehicleData } from '../models/data/vehicle-data';

// @name NcicSearchResultVehicleItemContent
interface INcicSearchResultVehicleItemContentProps {
    vehicleData: IVehicleData;
}

const props = defineProps<INcicSearchResultVehicleItemContentProps>();
</script>