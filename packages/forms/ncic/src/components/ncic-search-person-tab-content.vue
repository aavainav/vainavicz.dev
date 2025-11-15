<template>
    <form @submit.prevent="() => onSubmit()" class="mt-3">
        <div class="mb-3">
            <label for="searchInput" class="form-label">Search Query</label>
            <input type="text" class="form-control" :class="{ 'is-invalid': !props.results?.success && fieldError('firstName') }" id="searchInput" v-model="searchQuery" placeholder="Enter search term..." />
            <span class="invalid-feedback" v-if="!props.results?.success && fieldError('firstName')">{{ fieldError('firstName')?.message }}</span>
        </div>
        <button type="submit" class="btn btn-primary w-100">Search</button>
    </form>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { ServiceRegistry } from "@forms/service-registry";
import { INcicDataSearchResults, NcicPersonDataSearch, NcicSearchType } from "../models/ncic-data-search";
import { NcicService } from "../services/ncic-service";

interface INcicSearchPersonTabContentProps {
    type: NcicSearchType;
    results?: INcicDataSearchResults;
}

interface INcicSearchPersonTabContentEmits {
    (event: "update-results", results: INcicDataSearchResults): void;
    (event: "set-is-loading", loading: boolean): void;
}

const props = defineProps<INcicSearchPersonTabContentProps>();
const emits = defineEmits<INcicSearchPersonTabContentEmits>();

const serviceRegistry = ServiceRegistry.get();
const ncicService = serviceRegistry.getService<NcicService>("ncic-service");

if (!ncicService) throw new Error("The ncic service was not found or is not registered.");

const searchQuery = ref("");

const fieldError = computed(() => {
    const errors = props.results?.errors || [];
    return (field: string) => errors.find(error => error.field === field);
});

// TODO: Implement error handling and loading states
const onSubmit = async () => {
    emits("set-is-loading", true);

    const results = await ncicService.search<NcicPersonDataSearch>(props.type, { firstName: searchQuery.value });
    
    emits("update-results", results);
    emits("set-is-loading", false);
};
</script>
