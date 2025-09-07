<template>
  <div class="container-fluid min-vh-100">
    <div class="row h-100">
      <Sidebar />
      <div class="main-content flex-grow-1">
        <router-view :key="$route.fullPath" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useApplicationStore } from "../stores/application";
import Sidebar from "./sidebar.vue";

const applicationStore = useApplicationStore();
</script>

<style>
#app {
    background-color: #f7f7f7 !important; /* Light gray background */
}
.container-fluid {
    padding: 1em 0;
}

.main-content {
    margin-left: 70px; /* Same as sidebar width */
    min-height: 100vh;
}
</style>