<template>
    <div id="ncic-search-vehicle-tab-content">
        <form @submit.prevent="onSubmit" class="mt-3 mb-3">
            <div class="mb-3">
                <label for="searchVin" class="form-label">VIN</label>
                <input type="text" class="form-control" id="searchVin" v-model="searchVinQuery" placeholder="Enter VIN..." />
                
                <label for="searchMake" class="form-label">Make</label>
                <input type="text" class="form-control" id="searchMake" v-model="searchMakeQuery" placeholder="Enter Make..." />
                
                <span v-if="!result?.success">{{ result?.errors.join(", ") }}</span>
            </div>
            <button type="submit" class="btn btn-primary w-100">Search</button>
        </form>
        <ncic-search-result-item v-for="result in result?.results" :key="result.id" :item="result" />
    </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { ServiceRegistry } from "@forms/service-registry";
import { INcicDataSearchResults, NcicSearchType, NcicVehicleDataSearch } from "../models/ncic-data-search";
import { NcicService } from "../services/ncic-service";

import NcicSearchResultItem from "./ncic-search-result-item.vue";

interface INcicSearchVehicleTabContentProps {
    type: NcicSearchType;
}

const props = defineProps<INcicSearchVehicleTabContentProps>();

const serviceRegistry = ServiceRegistry.get();
const ncicService = serviceRegistry.getService<NcicService>("ncic-service");

if (!ncicService) throw new Error("The ncic service was not found or is not registered.");

const searchVinQuery = ref("");
const searchMakeQuery = ref("");
const result = ref<INcicDataSearchResults | undefined>(undefined);

const onSubmit = computed(() => {
    return async () => {
        try {
            result.value = await ncicService.search<NcicVehicleDataSearch>(props.type, { vin: searchVinQuery.value, make: searchMakeQuery.value });
            console.log("Search Results:", result.value);
        } catch (error) {
            console.error("Error during search:", error);
        }       
    }
});
</script>
