<template>
    <div id="ncic-search-tabs">
        <ul class="nav nav-tabs">
            <li class="nav-item">
                <button
                    class="nav-link"
                    :class="{ 'active': ncicStore.getSearchType === NcicSearchType.Person }"
                    aria-current="page"
                    @click.prevent="ncicStore.setSearchType(NcicSearchType.Person)">
                        <i class="bi bi-person-vcard"></i>
                </button>
            </li>
            <li class="nav-item">
                <button 
                    class="nav-link" 
                    :class="{ 'active': ncicStore.getSearchType === NcicSearchType.Vehicle }"
                    aria-current="page"
                    @click.prevent="ncicStore.setSearchType(NcicSearchType.Vehicle)">
                        <i class="bi bi-truck"></i>
                </button>
            </li>
        </ul>
        <div class="mt-3"><component :is="activeTabComponent" /></div>
    </div>  
</template>

<script setup lang="ts">
// @name NcicSearchTabs
import { computed } from "vue";
import { NcicSearchType } from "../models/ncic-data-search";
import NcicSearchPersonForm from "./ncic-search-person-form.vue";
import NcicSearchVehicleForm from "./ncic-search-vehicle-form.vue";

import { useNcicStore } from "../stores/ncic";

const ncicStore = useNcicStore();

const activeTabComponent = computed(() => {
    switch (ncicStore.getSearchType) {
        case NcicSearchType.Person:
            return NcicSearchPersonForm;
        case NcicSearchType.Vehicle:
            return NcicSearchVehicleForm;
        default:
            return null;
    }
});
</script>
