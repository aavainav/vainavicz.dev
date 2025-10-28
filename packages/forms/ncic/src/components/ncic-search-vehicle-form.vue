<template>
    <form @submit.prevent="onSubmit" class="mt-3">
        <div class="mb-3">
            <label for="searchVin" class="form-label">VIN</label>
            <input type="text" class="form-control" id="searchVin" v-model="searchVin" placeholder="Enter VIN..." />
            <label for="searchMake" class="form-label">Make</label>
            <input type="text" class="form-control" id="searchMake" v-model="searchMake" placeholder="Enter Make..." />
        </div>
        <button type="submit" class="btn btn-primary">Search</button>
    </form>
</template>

<script setup lang="ts">
// @name NcicSearchVehicleForm
import { ref } from "vue";
import { useNcicStore } from "../stores/ncic";

const ncicStore = useNcicStore();
const searchVin = ref('');
const searchMake = ref('');

const onSubmit = () => {
    // Perform search based on the searchQuery
    ncicStore.searchVehicle(searchVin.value);
};
</script>
