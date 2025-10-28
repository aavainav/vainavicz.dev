<template>
    <form @submit.prevent="onSubmit" class="mt-3">
        <div class="mb-3">
            <label for="searchInput" class="form-label">Search Query</label>
            <input type="text" class="form-control" id="searchInput" v-model="searchQuery" placeholder="Enter search term..." />
        </div>
        <button type="submit" class="btn btn-primary">Search</button>
    </form>
</template>

<script setup lang="ts">
// @name NcicSearchPersonForm
import { ref } from "vue";
import { useNcicStore } from "../stores/ncic";

const ncicStore = useNcicStore();
const searchQuery = ref("");

const onSubmit = () => {
    // Perform search based on the searchQuery
    ncicStore.searchPerson(searchQuery.value);
};
</script>
