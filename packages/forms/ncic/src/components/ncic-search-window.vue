<template>
    <div id="ncic-search-window">
        <NcicSearchForm />
        <NcicSearchResults />
    </div>
</template>

<script setup lang="ts">
// @name NcicSearchWindow
import NcicSearchForm from "./ncic-search-form.vue";
import NcicSearchResults from "./ncic-search-results.vue";

interface INcicSearchWindowProps {
    // Define props here as needed
}

const props = defineProps<INcicSearchWindowProps>();
</script>
