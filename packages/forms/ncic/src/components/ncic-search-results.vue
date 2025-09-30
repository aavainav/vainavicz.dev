<template>
    <div id="ncic-search-results">
        <div v-if="ncicStore.isLoading">Loading...</div>
        <div v-else-if="ncicStore.getResults.length">
            <h2>NCIC Search Results</h2>
            <NcicSearchResultItem v-for="(item, index) in ncicStore.getResults" :key="index" :data="item" />
        </div>
        <div v-else>No results found.</div>
    </div>
</template>

<script setup lang="ts">
// @name NcicSearchResults
import { useNcicStore } from '../stores/ncic';
import NcicSearchResultItem from './ncic-search-result-item.vue';

const ncicStore = useNcicStore();
</script>
