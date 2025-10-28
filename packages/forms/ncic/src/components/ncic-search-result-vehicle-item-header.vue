<template>
    <div class="ncic-search-result-vehicle-item-header">
        <span>{{ props.vehicleData.vin }}</span>
    </div>
</template>

<script setup lang="ts">
import { IVehicleData } from '../models/data/vehicle-data';

// @name NcicSearchResultVehicleItemHeader
interface INcicSearchResultVehicleItemHeaderProps {
    vehicleData: IVehicleData;
}

const props = defineProps<INcicSearchResultVehicleItemHeaderProps>();
</script>