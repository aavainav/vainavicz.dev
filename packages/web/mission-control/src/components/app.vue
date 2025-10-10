<template>
    <div class="min-vh-100">
        <sidebar />
        <suspense class="main-content">
            <router-view />
        </suspense>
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