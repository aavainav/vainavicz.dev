<template>
    <div class="card text-center shadow-sm border-0" style="width: 18rem;">
        <h1 class="mt-1"><i class="bi bi-c-square-fill"></i></h1>
        <div class="card-body">
            <h5 class="card-title">{{ formCardDetails.title }}</h5>
            <p class="card-text">{{ formCardDetails.description }}</p>
            <!-- TODO: Add a link to the form creation page -->
            <router-link :to="getRouteUrl(formCardDetails.title)" class="btn btn-primary">Create</router-link>
        </div>
    </div>
</template>

<!-- TODO: Alias importing from mission-control package doesn't work with code behind files. -->
<script setup lang="ts">
import { IFormCardDetails } from "../models/form-card-details";
//import { useRoute } from "vue-router";

//const route = useRoute();

interface IFormCardProps {
    formCardDetails: IFormCardDetails;
}

defineProps<IFormCardProps>()

// TODO: route.path was empty in a production build. Find a better way to get the base path.
function getRouteUrl(title: string): string {
    const formattedTitle = title.toLowerCase().replace(/\s+/g, "-");
    return `workbench/forms/${formattedTitle}`;
}
</script>

<style scoped>
.card .btn {
    background-color: #e94444;
    border: none;
}
</style>