<template>
    <form @submit.prevent="() => onSubmit()" class="mt-3">
        <div class="mb-3">
            <label for="searchInput" class="form-label">Search Query</label>
            <input type="text" class="form-control" id="searchInput" v-model="searchQuery" placeholder="Enter search term..." />
        </div>
        <button type="submit" class="btn btn-primary">Search</button>
    </form>
    <ncic-search-results :results="results" />
</template>

<script setup lang="ts">
import { ref } from "vue";
import { IDraggableItem, IImportablePerson, IImportableVehicle } from "@forms/core";
import { ServiceRegistry } from "@forms/service-registry";
import { NcicPersonDataSearch } from "../models/ncic-data-search";
import { NcicService } from "../services/ncic-service";

import NcicSearchResults from "./ncic-search-results.vue";

const serviceRegistry = ServiceRegistry.get();
const ncicService = serviceRegistry.getService<NcicService>("ncic-service");

if (!ncicService) throw new Error("The ncic service was not found or is not registered.");

const searchQuery = ref("");
const results = ref<Array<IDraggableItem<IImportablePerson | IImportableVehicle>>>([]);

// TODO: Implement error handling and loading states
const onSubmit = async () => {
    try {
        results.value = await ncicService.search<NcicPersonDataSearch>({ firstName: searchQuery.value });
        console.log("Search Results:", results.value);
    } catch (error) {
        console.error("Error during search:", error);
    }
};
</script>
