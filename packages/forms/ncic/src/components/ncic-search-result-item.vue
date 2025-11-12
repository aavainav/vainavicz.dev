<template>
    <f-draggable-item :item-data="props.ncicDataItem">
        <f-accordion 
            :id="`ncic-search-results-accordion-${props.ncicDataItem.id}`"
            :heading="`Adam Smith`"
            :icon="props.ncicDataItem.type">
            <div class="accordion-body">
                <p>{{ props.ncicDataItem.data }}</p>
            </div> 
        </f-accordion>
    </f-draggable-item>
</template>

<script setup lang="ts">
import { FAccordion, FDraggableItem, ImportablePersonSchema, ImportableVehicleSchema } from "@forms/core";
import { INcicDataItem } from "../models/ncic-data-item";

interface INcicSearchResultItemProps {
    ncicDataItem: INcicDataItem;
}

const props = defineProps<INcicSearchResultItemProps>();

const getDisplayData = (item: INcicDataItem): string => {
    switch (item.type) {
        case "person":
            const person = ImportablePersonSchema.parse(item.data);
            return `${person.firstName} ${person.lastName}, DOB: ${person.dateOfBirth}`;
        case "vehicle":
            const vehicle = ImportableVehicleSchema.parse(item.data);
            return `${vehicle.make} ${vehicle.model}, Plate: ${vehicle.licensePlate}`;
        default:
            return "Unknown item type";
    }
};
</script>