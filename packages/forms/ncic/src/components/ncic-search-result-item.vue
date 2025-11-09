<template>
    <f-draggable-item :item-data="props.ncicDataItem">
        <slot name="ncic-item-content">
            <div class="ncic-search-result-item accordion-item">
                <h2 :id="`ncic-heading-${props.ncicDataItem.id}`" class="accordion-header">
                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" :data-bs-target="`#ncic-collapse-${props.ncicDataItem.id}`" aria-expanded="false" :aria-controls="`ncic-collapse-${props.ncicDataItem.id}`">
                        <i 
                            class="bi me-3"
                            :class="{ 
                                'bi-person': tabIcon === 'person', 
                                'bi-car-front': tabIcon === 'vehicle' 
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
        </slot>
    </f-draggable-item>
    
</template>

<script setup lang="ts">
import { ref } from "vue";
import { DraggableItemType, FDraggableItem } from "@forms/core";
import { INcicDataItem } from "../models/ncic-data-item";

interface INcicSearchResultItemProps {
    ncicDataItem: INcicDataItem;
}

const props = defineProps<INcicSearchResultItemProps>();
const tabIcon = ref<DraggableItemType>(props.ncicDataItem.type);
</script>
