<template>
    <form @submit.prevent="() => onSubmit()" class="mt-3">
        <div class="mb-3">
            <label for="searchInput" class="form-label">Search Query</label>
            <input type="text" class="form-control" id="searchInput" v-model="searchQuery" placeholder="Enter search term..." />
            <span v-if="!props.results?.success">{{ props.results?.errors.join(", ") }}</span>
        </div>
        <button type="submit" class="btn btn-primary w-100">Search</button>
    </form>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { ServiceRegistry } from "@forms/service-registry";
import { INcicDataSearchResults, NcicPersonDataSearch, NcicSearchType } from "../models/ncic-data-search";
import { NcicService } from "../services/ncic-service";

interface INcicSearchPersonTabContentProps {
    type: NcicSearchType;
    results?: INcicDataSearchResults;
}

interface INcicSearchPersonTabContentEmits {
    (event: "update-results", results: INcicDataSearchResults): void;
}

const props = defineProps<INcicSearchPersonTabContentProps>();
const emits = defineEmits<INcicSearchPersonTabContentEmits>();

const serviceRegistry = ServiceRegistry.get();
const ncicService = serviceRegistry.getService<NcicService>("ncic-service");

if (!ncicService) throw new Error("The ncic service was not found or is not registered.");

const searchQuery = ref("");

// TODO: Implement error handling and loading states
const onSubmit = async () => {
    try {
        const results = await ncicService.search<NcicPersonDataSearch>(props.type, { firstName: searchQuery.value });
        emits("update-results", results);
    } catch (error) {
        console.error("Error during search:", error);
    }
};
</script>
