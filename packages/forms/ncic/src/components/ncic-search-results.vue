<template>
    <div id="ncic-search-results">
        <div v-if="ncicStore.isLoading">Loading...</div>
        <div v-else-if="ncicStore.getResults.length">
            <h2>NCIC Search Results</h2>

        </div>
        <div v-else>No results found.</div>
    </div>
</template>

<script setup lang="ts">
// @name NcicSearchResults
/* import { NcicDataItemType } from '../models/ncic-data-item'; */
import { useNcicStore } from '../stores/ncic';

const ncicStore = useNcicStore();
</script>
