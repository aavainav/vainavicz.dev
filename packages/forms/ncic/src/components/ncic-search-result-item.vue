<template>
    <div class="ncic-search-result-item accordion-item" draggable="true" @dragstart="onDragStart($event, props.ncicDataItem)">
        <h2 :id="`ncic-heading-${props.ncicDataItem.id}`" class="accordion-header">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" :data-bs-target="`#ncic-collapse-${props.ncicDataItem.id}`" aria-expanded="false" :aria-controls="`ncic-collapse-${props.ncicDataItem.id}`">
                <i 
                    class="bi me-3"
                    :class="{ 
                        'bi-person': tabIcon === DraggableItemType.person, 
                        'bi-car-front': tabIcon === DraggableItemType.vehicle 
                    }"></i>
                <slot name="ncic-item-header" />
            </button>
        </h2>
        <div :id="`ncic-collapse-${props.ncicDataItem.id}`" class="accordion-collapse collapse" :aria-labelledby="`ncic-heading-${props.ncicDataItem.id}`" data-bs-parent="#ncic-search-results-accordion">
            <div class="accordion-body">
                <slot name="ncic-item-content" />
            </div> 
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { DraggableItemType } from "@forms/core";
import { INcicDataItem } from "../models/ncic-data-item";

interface INcicSearchResultItemProps {
    ncicDataItem: INcicDataItem;
}

const props = defineProps<INcicSearchResultItemProps>();
const tabIcon = ref<DraggableItemType>(props.ncicDataItem.type);

function onDragStart(event: DragEvent, item: INcicDataItem) {
    event.dataTransfer?.setData("application/json", JSON.stringify(item));
    console.log('Drag started for item:', item);
}
</script>
