<template>
    <div class="ncic-search-result-item">
        <i 
            class="bi"
            :class="{ 
                'bi-person-circle': props.data.type === NcicDataItemType.Person, 
                'bi-car': props.data.type === NcicDataItemType.Vehicle 
            }"></i>
    </div>
</template>

<script setup lang="ts">
// @name NcicSearchResultItem
import { INcicDataItem, NcicDataItemType } from '../models/ncic-data-item';

interface INcicSearchResultItemProps {
    data: INcicDataItem;
}

const props = defineProps<INcicSearchResultItemProps>();
</script>
