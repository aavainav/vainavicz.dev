<template>
    <div class="min-vh-100 d-flex">
        <sidebar />
        <div class="main-content">
            <suspense>
                <router-view />
            </suspense>
        </div>
    </div>
</template>

<script setup lang="ts">
import { Suspense } from "vue";
import Sidebar from "./sidebar.vue";
</script>

<style>
.main-content {
    min-height: inherit;
    margin-left: 70px; /* Width of the sidebar */
}
</style>