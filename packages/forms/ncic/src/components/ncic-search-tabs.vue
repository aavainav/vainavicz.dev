<template>
    <div id="ncic-search-tabs">
        <ul class="nav nav-tabs">
            <li class="nav-item">
                <button
                    class="nav-link rounded-0"
                    :class="{ 'active': activeTab === NcicSearchType.Person }"
                    aria-current="page"
                    @click.prevent="activeTab = NcicSearchType.Person">
                        <i class="bi bi-person-vcard"></i>
                </button>
            </li>
            <li class="nav-item">
                <button 
                    class="nav-link rounded-0" 
                    :class="{ 'active': activeTab === NcicSearchType.Vehicle }"
                    aria-current="page"
                    @click.prevent="activeTab = NcicSearchType.Vehicle">
                        <i class="bi bi-truck"></i>
                </button>
            </li>
        </ul>
        <div class="mt-3"><component :is="activeTabComponent" /></div>
    </div>  
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { NcicSearchType } from "../models/ncic-data-search";

import NcicSearchPersonForm from "./ncic-search-person-form.vue";
import NcicSearchVehicleForm from "./ncic-search-vehicle-form.vue";

const activeTab = ref<NcicSearchType>(NcicSearchType.Person);

const activeTabComponent = computed(() => {
    switch (activeTab.value) {
        case NcicSearchType.Person:
            return NcicSearchPersonForm;
        case NcicSearchType.Vehicle:
            return NcicSearchVehicleForm;
        default:
            return null;
    }
});
</script>