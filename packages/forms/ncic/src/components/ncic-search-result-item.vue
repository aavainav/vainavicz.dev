<template>
    <f-draggable-item :item-data="props.item">
        <f-accordion 
            :id="`ncic-search-results-accordion-${props.item.id}`"
            :heading="`Adam Smith`"
            :icon="props.item.type">
            <div class="accordion-body">
                <p>{{ getDisplayData(props.item) }}</p>
            </div>
        </f-accordion>
    </f-draggable-item>
</template>

<script setup lang="ts">
import { FAccordion, FDraggableItem, ImportablePersonSchema, ImportableVehicleSchema } from "@forms/core";
import { INcicDataItem } from "../models/ncic-data-item";

interface INcicSearchResultItemProps {
    item: INcicDataItem;
}

const props = defineProps<INcicSearchResultItemProps>();

const getDisplayData = (item: INcicDataItem): string => {
    switch (item.type) {
        case "person":
            const person = ImportablePersonSchema.parse(item.data);
            return `${person.firstName} ${person.lastName}`;
        case "vehicle":
            const vehicle = ImportableVehicleSchema.parse(item.data);
            return `${vehicle.make} ${vehicle.model}`;
        default:
            return "Unknown item type";
    }
};
</script>