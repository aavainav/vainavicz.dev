<template>
    <div id="ncic-search-window">
        <NcicSearchTabs />
        <NcicSearchResults />
    </div>
</template>

<script setup lang="ts">
// @name NcicSearchWindow
import NcicSearchTabs from "./ncic-search-tabs.vue";
import NcicSearchResults from "./ncic-search-results.vue";

interface INcicSearchWindowProps {
    // Define props here as needed
}

const props = defineProps<INcicSearchWindowProps>();
</script>
