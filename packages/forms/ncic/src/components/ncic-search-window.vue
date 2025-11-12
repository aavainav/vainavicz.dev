<template>
    <div id="ncic-search-window">
        <ncic-search-tabs />
    </div>
</template>

<script setup lang="ts">
import NcicSearchTabs from "./ncic-search-tabs.vue";

interface INcicSearchWindowProps {
    // Define props here as needed
}

defineProps<INcicSearchWindowProps>();
</script>
