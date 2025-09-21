<template>
  <div class="container-fluid min-vh-100">
    <div class="h-100">
      <Sidebar />
      <div class="main-content container flex-grow-1">
        <RouterView :key="$route.fullPath" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
//import { useApplicationStore } from "../stores/application";
import Sidebar from "./sidebar.vue";

//const applicationStore = useApplicationStore();
</script>

<style>
#app {
    background-color: #f7f7f7 !important; /* Light gray background */
}
.container-fluid {
    padding: 1em 0;
}

.main-content {
    min-height: inherit;

}
</style>