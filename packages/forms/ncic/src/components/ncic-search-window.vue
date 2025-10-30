<template>
    <div id="ncic-search-window">
        <ncic-search-tabs />
        <ncic-search-results />
    </div>
</template>

<script setup lang="ts">
import NcicSearchTabs from "./ncic-search-tabs.vue";
import NcicSearchResults from "./ncic-search-results.vue";

interface INcicSearchWindowProps {
    // Define props here as needed
}

defineProps<INcicSearchWindowProps>();
</script>
