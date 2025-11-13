<template>
    <form @submit.prevent="() => onSubmit()" class="mt-3">
        <div class="mb-3">
            <label for="searchInput" class="form-label">Search Query</label>
            <input type="text" class="form-control" id="searchInput" v-model="searchQuery" placeholder="Enter search term..." />
            <span v-if="!result?.success">{{ result?.errors.join(", ") }}</span>
        </div>
        <button type="submit" class="btn btn-primary w-100">Search</button>
    </form>
    <ncic-search-result-item v-for="result in result?.results" :key="result.id" :item="result" />
</template>

<script setup lang="ts">
import { ref } from "vue";
import { ServiceRegistry } from "@forms/service-registry";
import { INcicDataSearchResults, NcicPersonDataSearch, NcicSearchType } from "../models/ncic-data-search";
import { NcicService } from "../services/ncic-service";

import NcicSearchResultItem from "./ncic-search-result-item.vue";

interface INcicSearchPersonTabContentProps {
    type: NcicSearchType;
}

const props = defineProps<INcicSearchPersonTabContentProps>();

const serviceRegistry = ServiceRegistry.get();
const ncicService = serviceRegistry.getService<NcicService>("ncic-service");

if (!ncicService) throw new Error("The ncic service was not found or is not registered.");

const searchQuery = ref("");
const result = ref<INcicDataSearchResults | undefined>(undefined);

// TODO: Implement error handling and loading states
const onSubmit = async () => {
    try {
        result.value = await ncicService.search<NcicPersonDataSearch>(props.type, { firstName: searchQuery.value });
        console.log("Search Result:", result.value);
    } catch (error) {
        console.error("Error during search:", error);
    }
};
</script>
