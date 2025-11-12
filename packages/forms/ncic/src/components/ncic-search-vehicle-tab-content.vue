<template>
    <div id="ncic-search-vehicle-tab-content">
        <form @submit.prevent="onSubmit" class="mt-3">
            <div class="mb-3">
                <label for="searchVin" class="form-label">VIN</label>
                <input type="text" class="form-control" id="searchVin" v-model="searchVinQuery" placeholder="Enter VIN..." />
                <label for="searchMake" class="form-label">Make</label>
                <input type="text" class="form-control" id="searchMake" v-model="searchMakeQuery" placeholder="Enter Make..." />
            </div>
            <button type="submit" class="btn btn-primary">Search</button>
        </form>
        <ncic-search-results :results="results" />
    </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { IDraggableItem, IImportablePerson, IImportableVehicle } from "@forms/core";
import { ServiceRegistry } from "@forms/service-registry";
import { NcicVehicleDataSearch } from "../models/ncic-data-search";
import { NcicService } from "../services/ncic-service";

import NcicSearchResults from "./ncic-search-results.vue";

const serviceRegistry = ServiceRegistry.get();
const ncicService = serviceRegistry.getService<NcicService>("ncic-service");

if (!ncicService) throw new Error("The ncic service was not found or is not registered.");

const searchVinQuery = ref("");
const searchMakeQuery = ref("");
const results = ref<Array<IDraggableItem<IImportablePerson | IImportableVehicle>>>([]);

const onSubmit = async () => {
    try {
        results.value = await ncicService.search<NcicVehicleDataSearch>({ vin: searchVinQuery.value, make: searchMakeQuery.value });
        console.log("Search Results:", results.value);
    } catch (error) {
        console.error("Error during search:", error);
    }
};
</script>
