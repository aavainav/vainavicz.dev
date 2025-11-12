<template>
    <div id="ncic-search-results">
        <ncic-search-result-item v-for="(item, index) in props.results" :key="index" :ncicDataItem="item" />
    </div>
</template>

<script setup lang="ts">
import { IDraggableItem, IImportablePerson, IImportableVehicle } from "@forms/core";

import NcicSearchResultItem from "./ncic-search-result-item.vue";

interface INcicSearchResultsProps {
    results: Array<IDraggableItem<IImportablePerson | IImportableVehicle>>;
}

const props = defineProps<INcicSearchResultsProps>();
</script>
