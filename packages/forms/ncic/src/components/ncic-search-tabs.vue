<template>
    <div id="ncic-search-form">
        <ul class="nav nav-tabs">
            <li class="nav-item">
                <a class="nav-link active" aria-current="page" href="#"><i class="bi bi-person-vcard"></i></a>
            </li>
            <li class="nav-item">
                <a class="nav-link" href="#"><i class="bi bi-truck"></i></a>
            </li>
        </ul>

        <form @submit.prevent="onSubmit" class="mt-3">
            <div class="mb-3">
                <label for="searchInput" class="form-label">Search Query</label>
                <input type="text" class="form-control" id="searchInput" v-model="searchQuery" placeholder="Enter search term..." />
            </div>
            <button type="submit" class="btn btn-primary">Search</button>
        </form>
    </div>  
</template>

<script setup lang="ts">
// @name NcicSearchForm
import { ref } from "vue";
import { NcicSearchType } from "../models/ncic-data-search";
import { useNcicStore } from "../stores/ncic";

const ncicStore = useNcicStore();
const searchQuery = ref('');

const onSubmit = () => {
    // Perform search based on the searchQuery
    ncicStore.searchPerson(searchQuery.value);
};
</script>
