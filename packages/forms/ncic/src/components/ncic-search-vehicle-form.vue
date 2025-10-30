<template>
    <form @submit.prevent="onSubmit" class="mt-3">
        <div class="mb-3">
            <label for="searchVin" class="form-label">VIN</label>
            <input type="text" class="form-control" id="searchVin" v-model="searchVinQuery" placeholder="Enter VIN..." />
            <label for="searchMake" class="form-label">Make</label>
            <input type="text" class="form-control" id="searchMake" v-model="searchMakeQuery" placeholder="Enter Make..." />
        </div>
        <button type="submit" class="btn btn-primary">Search</button>
    </form>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { ServiceRegistry } from "@forms/services";
import { NcicService } from "../services/ncic-service";

const serviceRegistry = ServiceRegistry.get();
const ncicService = serviceRegistry.getService<NcicService>("ncic-service");

if (!ncicService) throw new Error("The ncic service was not found or is not registered.");

const searchVinQuery = ref("");
const searchMakeQuery = ref("");

const onSubmit = async () => {
    try {
        const results = await ncicService.getVehicleData(searchVinQuery.value);
        console.log("Search Results:", results);
    } catch (error) {
        console.error("Error during search:", error);
    }
};
</script>
