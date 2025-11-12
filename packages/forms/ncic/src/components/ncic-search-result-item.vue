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
import { ref } from "vue";
import { DraggableItem, FAccordion, FDraggableItem, IImportablePerson } from "@forms/core";
import { INcicDataItem } from "../models/ncic-data-item";

interface INcicSearchResultItemProps {
    ncicDataItem: INcicDataItem;
}
</script>