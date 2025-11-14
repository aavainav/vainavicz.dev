<template>
    <f-draggable-item :item-data="props.item">
        <f-accordion 
            :id="`ncic-search-results-accordion-${props.item.id}`"
            :heading="getHeading(props.item)"
            :icon="getIcon(props.item.type)">
                <component 
                    :is="getContentComponent(props.item)" 
                    :data="props.item.data" />
        </f-accordion>
    </f-draggable-item>
</template>

<script setup lang="ts">
import { FAccordion, FDraggableItem, IImportablePerson, IImportableVehicle, validateImportablePerson, validateImportableVehicle } from "@forms/core";
import { INcicDataItem } from "../models/ncic-data-item";
import { getIcon } from "../utilities/get-icon";

import NcicSearchPersonResultItemContent from "./ncic-search-person-result-item-content.vue";
import NcicSearchVehicleResultItemContent from "./ncic-search-vehicle-result-item-content.vue";

interface INcicSearchResultItemProps {
    item: INcicDataItem;
}

const props = defineProps<INcicSearchResultItemProps>();

const getHeading = (item: INcicDataItem): string => {
    switch (item.type) {
        case "person":
            const person = validateImportablePerson(item.data as IImportablePerson);
            return `${person.firstName} ${person.lastName}`;
        case "vehicle":
            const vehicle = validateImportableVehicle(item.data as IImportableVehicle);
            return `${vehicle.make} ${vehicle.model}`;
        default:
            return "Unknown item type";
    }
};

const getContentComponent = (item: INcicDataItem) => {
    switch (item.type) {
        case "person":
            return NcicSearchPersonResultItemContent;
        case "vehicle":
            return NcicSearchVehicleResultItemContent;
        default:
            return "div"; // Fallback to a simple div if type is unknown
    }
};
</script>