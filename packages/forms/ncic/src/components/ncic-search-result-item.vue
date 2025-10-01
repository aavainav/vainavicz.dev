<template>
    <div class="ncic-search-result-item accordion-item" draggable="true" @dragstart="onDragStart($event, props.ncicDataItem)">
        <h2 :id="`ncic-heading-${props.ncicDataItem.data.id}`" class="accordion-header">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" :data-bs-target="`#ncic-collapse-${props.ncicDataItem.data.id}`" aria-expanded="false" :aria-controls="`ncic-collapse-${props.ncicDataItem.data.id}`">
                <i 
                    class="bi me-3"
                    :class="{ 
                        'bi-person': props.ncicDataItem.type === NcicDataItemType.Person, 
                        'bi-car-front': props.ncicDataItem.type === NcicDataItemType.Vehicle 
                    }"></i>
                <slot name="ncic-item-header" />
            </button>
        </h2>
        <div :id="`ncic-collapse-${props.ncicDataItem.data.id}`" class="accordion-collapse collapse" :aria-labelledby="`ncic-heading-${props.ncicDataItem.data.id}`" data-bs-parent="#ncic-search-results-accordion">
            <div class="accordion-body">
                <slot name="ncic-item-content" />
            </div> 
        </div>
    </div>
</template>

<script setup lang="ts">
// @name NcicSearchResultItem
import { INcicDataItem, NcicDataItemType } from '../models/ncic-data-item';

interface INcicSearchResultItemProps {
    ncicDataItem: INcicDataItem;
}

const props = defineProps<INcicSearchResultItemProps>();

function onDragStart(event: DragEvent, item: INcicDataItem) {
    event.dataTransfer?.setData("application/json", JSON.stringify(item));
    console.log('Drag started for item:', item);
}
</script>
