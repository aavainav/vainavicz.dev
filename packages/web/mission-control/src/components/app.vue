<template>
  <div class="min-vh-100">
    <Sidebar />
    <div class="main-content">
      <RouterView :key="$route.fullPath" />
    </div>
  </div>
</template>

<script setup lang="ts">
//import { useApplicationStore } from "../stores/application";
import Sidebar from "./sidebar.vue";

//const applicationStore = useApplicationStore();
</script>

<style>
.main-content {
    min-height: inherit;
    margin-left: 70px; /* Width of the sidebar */
}
</style>